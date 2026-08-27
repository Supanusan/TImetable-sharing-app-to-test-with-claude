"use client";

import React from "react";
import Link from "next/link";
import { Play, MapPin, Clock, CalendarDays } from "lucide-react";
import { cn, formatTime, formatTimeRange } from "@/lib/utils";
import { getEventColor } from "@/constants/colors";
import type { TimetableEntry } from "@/types/timetable.types";
import { Button } from "@/components/ui/button";

interface TodayClassesProps {
  entries: TimetableEntry[];
  timetableName?: string;
}

export function TodayClasses({ entries, timetableName }: TodayClassesProps) {
  // Get current weekday lowercase
  const today = new Date()
    .toLocaleString("en-US", { weekday: "long" })
    .toLowerCase();

  const todayEntries = entries
    .filter((e) => e.day === today)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const getCurrentAndNextClass = () => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    let upcoming: TimetableEntry | null = null;

    for (const entry of todayEntries) {
      const [sh, sm] = entry.startTime.split(":").map(Number);
      const startMinutes = sh * 60 + sm;

      if (startMinutes > currentMinutes) {
        upcoming = entry;
        break;
      }
    }

    return { upcoming };
  };

  const { upcoming } = getCurrentAndNextClass();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Upcoming class alert */}
      <div className="lg:col-span-1 flex flex-col justify-between p-5 rounded-xl border border-primary/20 bg-primary/5 text-primary">
        <div>
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-[10px] font-bold uppercase tracking-wider mb-3">
            Next Session
          </div>
          {upcoming ? (
            <div className="space-y-3">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  {upcoming.courseCode}
                </h3>
                <p className="text-sm font-semibold text-muted-foreground line-clamp-1">
                  {upcoming.courseName}
                </p>
              </div>
              <div className="space-y-1 text-xs text-muted-foreground font-semibold">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatTimeRange(upcoming.startTime, upcoming.endTime)}</span>
                </div>
                {upcoming.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{upcoming.location}</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="py-6 text-center lg:text-left">
              <p className="text-sm font-bold text-foreground">No upcoming sessions</p>
              <p className="text-xs text-muted-foreground mt-1">
                You are done with scheduled classes for today!
              </p>
            </div>
          )}
        </div>

        <Link href="/timetable" className="mt-6 lg:mt-0">
          <Button size="sm" className="w-full gap-1.5 text-xs font-semibold shadow-sm">
            <Play className="w-3 h-3 fill-current" /> Launch Planner
          </Button>
        </Link>
      </div>

      {/* Today's timeline list */}
      <div className="lg:col-span-2 p-5 rounded-xl border bg-card shadow-sm flex flex-col">
        <div className="flex justify-between items-center mb-4 pb-3 border-b">
          <h3 className="text-sm font-bold tracking-tight">Today&apos;s Schedule</h3>
          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
            {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
          </span>
        </div>

        {todayEntries.length > 0 ? (
          <div className="flex-1 overflow-y-auto max-h-[220px] pr-1 space-y-3 no-scrollbar">
            {todayEntries.map((entry, idx) => {
              const colorSpec = getEventColor(entry.color);
              return (
                <div key={entry._id} className="flex gap-4 items-start relative">
                  {/* Timeline bullet dot */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className={cn("w-2.5 h-2.5 rounded-full ring-4 ring-background", colorSpec.dot)} />
                    {idx < todayEntries.length - 1 && (
                      <div className="w-0.5 h-12 bg-border/40 mt-1" />
                    )}
                  </div>

                  {/* Card content */}
                  <div className="flex-1 min-w-0 flex items-center justify-between gap-4 p-2.5 rounded-lg border bg-muted/20 hover:bg-muted/30 transition-colors">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-foreground truncate">
                        {entry.courseCode} — {entry.courseName}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-semibold mt-0.5 flex items-center gap-2">
                        <span>{formatTimeRange(entry.startTime, entry.endTime)}</span>
                        {entry.location && (
                          <span className="flex items-center gap-0.5">
                            <MapPin className="w-3 h-3 shrink-0" /> {entry.location}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
            <CalendarDays className="w-8 h-8 text-muted-foreground/60 mb-2" />
            <p className="text-xs font-semibold">No classes scheduled today</p>
            <p className="text-[10px] text-muted-foreground mt-0.5 max-w-[200px]">
              Enjoy your study break! Make sure active semester templates are linked.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
