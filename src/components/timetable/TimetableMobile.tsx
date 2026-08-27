"use client";

import React from "react";
import { Plus, MapPin, User, CalendarRange } from "lucide-react";
import { cn, formatTimeRange } from "@/lib/utils";
import { DAYS } from "@/constants/days";
import { getEventColor } from "@/constants/colors";
import type { TimetableEntry } from "@/types/timetable.types";
import { useUIStore } from "@/store/ui.store";
import { Button } from "@/components/ui/button";

interface TimetableMobileProps {
  entries: TimetableEntry[];
  isReadOnly?: boolean;
}

export function TimetableMobile({ entries, isReadOnly = false }: TimetableMobileProps) {
  const { activeDay, setActiveDay, showWeekend, openAddClass, openEditClass } = useUIStore();

  const daysToRender = showWeekend ? DAYS : DAYS.slice(0, 5);

  const getEntriesForActiveDay = () => {
    return entries
      .filter((e) => e.day === activeDay)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const activeDayEntries = getEntriesForActiveDay();

  return (
    <div className="flex flex-col gap-4">
      {/* Day Selector Buttons Row */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
        {daysToRender.map((day) => {
          const isActive = activeDay === day.id;
          const dayCount = entries.filter((e) => e.day === day.id).length;

          return (
            <button
              key={day.id}
              onClick={() => setActiveDay(day.id as any)}
              className={cn(
                "flex flex-col items-center gap-0.5 min-w-[58px] py-2 px-3 rounded-lg border text-center transition-all",
                isActive
                  ? "bg-primary border-primary text-primary-foreground shadow-sm"
                  : "bg-card border-border text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <span className="text-[10px] uppercase font-semibold opacity-80">{day.short}</span>
              <span className={cn(
                "text-xs font-bold",
                isActive ? "text-primary-foreground" : "text-foreground"
              )}>
                {dayCount > 0 ? dayCount : "—"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Classes list */}
      <div className="space-y-3">
        {activeDayEntries.length > 0 ? (
          activeDayEntries.map((entry) => {
            const colorSpec = getEventColor(entry.color);
            return (
              <div
                key={entry._id}
                onClick={() => {
                  if (!isReadOnly) {
                    openEditClass(entry);
                  }
                }}
                className={cn(
                  "p-4 rounded-xl border flex flex-col justify-between transition-colors shadow-sm",
                  colorSpec.bg,
                  colorSpec.border,
                  colorSpec.text,
                  !isReadOnly && "cursor-pointer active:scale-[0.99]"
                )}
              >
                <div>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      {entry.courseCode}
                    </span>
                    <span className="text-[10px] font-bold opacity-90">
                      {formatTimeRange(entry.startTime, entry.endTime)}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold mt-1 leading-snug">
                    {entry.courseName}
                  </h4>
                </div>

                {(entry.location || entry.lecturer) && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 pt-3 border-t border-current/10 text-[10px] font-medium opacity-80 shrink-0">
                    {entry.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {entry.location}
                      </span>
                    )}
                    {entry.lecturer && (
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" /> {entry.lecturer}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-8 border border-dashed rounded-xl bg-card/40 mt-2">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-3">
              <CalendarRange className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold text-foreground">No classes scheduled</p>
            <p className="text-[11px] text-muted-foreground max-w-[200px] mt-0.5">
              Enjoy your day off, or add a class to get started.
            </p>
            {!isReadOnly && (
              <Button
                onClick={() => openAddClass(activeDay)}
                size="sm"
                variant="outline"
                className="mt-4 gap-1.5 text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" /> Add Class
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
