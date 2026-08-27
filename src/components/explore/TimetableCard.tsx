"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck, Calendar, Eye, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TimetableCardProps {
  timetable: {
    _id: string;
    shareId: string;
    name: string;
    university?: string;
    faculty?: string;
    department?: string;
    semester?: string;
    batch?: string;
    viewCount: number;
    entryCount?: number;
    owner: {
      name: string;
      image?: string;
      university?: string;
    };
  };
  isSaved?: boolean;
  onSaveToggle?: (id: string) => void;
  isSaving?: boolean;
}

export function TimetableCard({
  timetable,
  isSaved = false,
  onSaveToggle,
  isSaving = false,
}: TimetableCardProps) {
  const initials = timetable.owner?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="border bg-card shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
      <CardContent className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        {/* Card Header: Title & Bookmark */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <h4 className="text-sm font-bold text-foreground leading-snug line-clamp-1">
              {timetable.name}
            </h4>
            <p className="text-[10px] text-muted-foreground font-semibold truncate">
              {timetable.university || "University"} • {timetable.semester || "Semester"}
            </p>
          </div>

          {onSaveToggle && (
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 rounded-lg text-muted-foreground hover:text-primary shrink-0"
              onClick={(e) => {
                e.preventDefault();
                onSaveToggle(timetable._id);
              }}
              disabled={isSaving}
            >
              {isSaved ? (
                <BookmarkCheck className="w-4.5 h-4.5 text-primary" />
              ) : (
                <Bookmark className="w-4.5 h-4.5" />
              )}
            </Button>
          )}
        </div>

        {/* Metadata Badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {timetable.department && (
            <span className="px-2 py-0.5 rounded bg-muted text-[10px] font-semibold text-muted-foreground max-w-[120px] truncate">
              {timetable.department}
            </span>
          )}
          {timetable.batch && (
            <span className="px-2 py-0.5 rounded bg-muted text-[10px] font-semibold text-muted-foreground">
              {timetable.batch}
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-primary/10 text-[10px] font-semibold text-primary flex items-center gap-1">
            <Layers className="w-3 h-3 shrink-0" /> {timetable.entryCount || 0} Classes
          </span>
        </div>

        {/* Owner Info and Stats Footer */}
        <div className="flex items-center justify-between border-t pt-3.5 mt-auto">
          <div className="flex items-center gap-2 min-w-0">
            <Avatar className="w-6 h-6 border bg-muted">
              <AvatarImage src={timetable.owner?.image} alt={timetable.owner?.name} />
              <AvatarFallback className="text-[9px] font-bold bg-primary/10 text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            <span className="text-[10px] font-medium text-foreground truncate max-w-[80px]">
              {timetable.owner?.name.split(" ")[0]}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[10px] font-semibold text-muted-foreground shrink-0">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 shrink-0" /> {timetable.viewCount}
            </span>
            
            <Link href={`/timetable/${timetable.shareId}`}>
              <Button size="sm" variant="outline" className="h-7 text-[10px] font-semibold px-2.5">
                View Schedule
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
