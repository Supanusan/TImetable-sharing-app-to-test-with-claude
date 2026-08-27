"use client";

import React from "react";
import { MapPin, User, Copy, Trash } from "lucide-react";
import { cn, formatTimeRange } from "@/lib/utils";
import { getEventColor } from "@/constants/colors";
import type { TimetableEntry } from "@/types/timetable.types";
import { useUIStore } from "@/store/ui.store";

interface TimetableEventProps {
  entry: TimetableEntry;
  style?: React.CSSProperties;
  onDuplicate?: (entryId: string) => void;
  onDelete?: (entryId: string) => void;
  isReadOnly?: boolean;
}

export function TimetableEvent({
  entry,
  style,
  onDuplicate,
  onDelete,
  isReadOnly = false,
}: TimetableEventProps) {
  const { openEditClass } = useUIStore();
  const colorSpec = getEventColor(entry.color);

  return (
    <div
      style={style}
      className={cn(
        "absolute inset-x-1 rounded-lg border p-2 flex flex-col justify-between overflow-hidden transition-all shadow-sm hover:shadow",
        colorSpec.bg,
        colorSpec.border,
        colorSpec.text,
        !isReadOnly && "cursor-pointer select-none group/event"
      )}
      onClick={() => {
        if (!isReadOnly) {
          openEditClass(entry);
        }
      }}
    >
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-bold tracking-wide uppercase truncate">
            {entry.courseCode}
          </span>
          
          {/* Quick inline actions for owner */}
          {!isReadOnly && (
            <div className="hidden group-hover/event:flex items-center gap-1 shrink-0 bg-background/80 backdrop-blur-sm rounded px-1 py-0.5 border border-border/50">
              {onDuplicate && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicate(entry._id);
                  }}
                  className="p-0.5 hover:bg-muted rounded transition-colors text-muted-foreground hover:text-foreground"
                  title="Duplicate to tomorrow"
                >
                  <Copy className="w-3 h-3" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm("Are you sure you want to delete this class?")) {
                      onDelete(entry._id);
                    }
                  }}
                  className="p-0.5 hover:bg-destructive/10 rounded transition-colors text-muted-foreground hover:text-destructive"
                  title="Delete class"
                >
                  <Trash className="w-3 h-3" />
                </button>
              )}
            </div>
          )}
        </div>

        <h4 className="text-xs font-bold leading-tight mt-0.5 truncate">
          {entry.courseName}
        </h4>
      </div>

      <div className="space-y-0.5 mt-1.5 shrink-0">
        <div className="text-[9px] font-medium leading-none flex items-center gap-1 opacity-90 truncate">
          {formatTimeRange(entry.startTime, entry.endTime)}
        </div>
        
        {entry.location && (
          <div className="text-[9px] leading-none flex items-center gap-1 opacity-80 truncate">
            <MapPin className="w-2.5 h-2.5 shrink-0" />
            <span>{entry.location}</span>
          </div>
        )}

        {entry.lecturer && (
          <div className="text-[9px] leading-none flex items-center gap-1 opacity-80 truncate">
            <User className="w-2.5 h-2.5 shrink-0" />
            <span>{entry.lecturer}</span>
          </div>
        )}
      </div>
    </div>
  );
}
