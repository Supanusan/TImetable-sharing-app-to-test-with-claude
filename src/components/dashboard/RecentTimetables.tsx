"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Eye, EyeOff, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RecentTimetablesProps {
  timetables: any[];
}

export function RecentTimetables({ timetables }: RecentTimetablesProps) {
  if (timetables.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-bold tracking-tight">Recent Timetables</h3>
        <Link href="/timetable" className="text-xs font-semibold text-primary hover:underline">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {timetables.slice(0, 4).map((t) => (
          <div
            key={t._id}
            className="flex items-center justify-between p-4 rounded-xl border bg-card shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded bg-muted text-muted-foreground shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-foreground truncate">{t.name}</h4>
              </div>
              <p className="text-[10px] text-muted-foreground font-semibold truncate pl-8">
                {t.university || "No University"} • {t.semester || "No Semester"}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-4">
              {t.isPublic ? (
                <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20" title="Publicly accessible">
                  <Eye className="w-3.5 h-3.5" />
                </div>
              ) : (
                <div className="p-1.5 rounded bg-muted text-muted-foreground" title="Private">
                  <EyeOff className="w-3.5 h-3.5" />
                </div>
              )}

              <Link href={`/timetable`}>
                <Button size="icon" variant="ghost" className="w-8 h-8 rounded-lg">
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
