"use client";

import React from "react";
import { Plus } from "lucide-react";
import { cn, timeToMinutes } from "@/lib/utils";
import { DAYS, TIMETABLE_START_HOUR, TIMETABLE_END_HOUR, TIMETABLE_HOUR_HEIGHT } from "@/constants/days";
import type { TimetableEntry } from "@/types/timetable.types";
import { TimetableEvent } from "./TimetableEvent";
import { useUIStore } from "@/store/ui.store";

interface TimetableGridProps {
  entries: TimetableEntry[];
  onDuplicate?: (entryId: string) => void;
  onDelete?: (entryId: string) => void;
  isReadOnly?: boolean;
}

export function TimetableGrid({
  entries,
  onDuplicate,
  onDelete,
  isReadOnly = false,
}: TimetableGridProps) {
  const { showWeekend, openAddClass } = useUIStore();

  const daysToRender = showWeekend ? DAYS : DAYS.slice(0, 5);
  const hours = Array.from(
    { length: TIMETABLE_END_HOUR - TIMETABLE_START_HOUR + 1 },
    (_, i) => TIMETABLE_START_HOUR + i
  );

  const calculateEventPosition = (entry: TimetableEntry) => {
    const startMinutes = timeToMinutes(entry.startTime);
    const endMinutes = timeToMinutes(entry.endTime);
    const offsetMinutes = startMinutes - TIMETABLE_START_HOUR * 60;
    const durationMinutes = endMinutes - startMinutes;

    const top = (offsetMinutes / 60) * TIMETABLE_HOUR_HEIGHT;
    const height = (durationMinutes / 60) * TIMETABLE_HOUR_HEIGHT;

    return { top, height };
  };

  const getEntriesForDay = (dayId: string) => {
    return entries.filter((e) => e.day === dayId);
  };

  const formatHourLabel = (hour: number) => {
    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
    return `${displayHour} ${period}`;
  };

  return (
    <div className="relative rounded-xl border border-border bg-card overflow-hidden shadow-sm flex flex-col">
      {/* Grid Header */}
      <div className="grid grid-cols-[80px_1fr] border-b border-border bg-muted/40 divide-x divide-border">
        {/* Empty corner top left */}
        <div className="h-10 flex items-center justify-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
          Time
        </div>
        
        {/* Days labels */}
        <div className="grid h-10 divide-x divide-border" style={{ gridTemplateColumns: `repeat(${daysToRender.length}, 1fr)` }}>
          {daysToRender.map((day) => (
            <div
              key={day.id}
              className="flex items-center justify-center text-xs font-semibold text-foreground/90 uppercase tracking-wider"
            >
              {day.label}
            </div>
          ))}
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-[80px_1fr] divide-x divide-border relative">
        {/* Hour label column */}
        <div className="flex flex-col select-none bg-muted/10">
          {hours.map((hour) => (
            <div
              key={hour}
              className="flex items-start justify-center pt-2 text-[10px] font-semibold text-muted-foreground/80"
              style={{ height: TIMETABLE_HOUR_HEIGHT }}
            >
              {formatHourLabel(hour)}
            </div>
          ))}
        </div>

        {/* Days columns */}
        <div
          className="relative grid divide-x divide-border"
          style={{
            gridTemplateColumns: `repeat(${daysToRender.length}, 1fr)`,
            height: hours.length * TIMETABLE_HOUR_HEIGHT,
          }}
        >
          {/* Horizontal grid guide lines */}
          <div className="absolute inset-0 flex flex-col pointer-events-none">
            {hours.map((hour, idx) => (
              <div
                key={hour}
                className={cn(
                  "w-full border-t border-border/40",
                  idx === 0 && "border-t-0"
                )}
                style={{ height: TIMETABLE_HOUR_HEIGHT }}
              />
            ))}
          </div>

          {/* Render Columns for each Day */}
          {daysToRender.map((day) => {
            const dayEntries = getEntriesForDay(day.id);
            return (
              <div
                key={day.id}
                className="relative h-full group/col hover:bg-muted/10 transition-colors"
                onClick={() => {
                  if (!isReadOnly) {
                    openAddClass(day.id as any);
                  }
                }}
              >
                {/* Visual indicator / quick add button on hover */}
                {!isReadOnly && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/col:opacity-100 transition-opacity pointer-events-none">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold shadow-sm">
                      <Plus className="w-3.5 h-3.5" /> Add Class
                    </div>
                  </div>
                )}

                {/* Day entries */}
                {dayEntries.map((entry) => {
                  const { top, height } = calculateEventPosition(entry);
                  return (
                    <div key={entry._id} onClick={(e) => e.stopPropagation()}>
                      <TimetableEvent
                        entry={entry}
                        style={{ top, height }}
                        onDuplicate={onDuplicate}
                        onDelete={onDelete}
                        isReadOnly={isReadOnly}
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
