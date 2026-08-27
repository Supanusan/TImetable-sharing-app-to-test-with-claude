"use client";

import React, { useState } from "react";
import { Bookmark } from "lucide-react";
import { TimetableCard } from "@/components/explore/TimetableCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { unsaveTimetable } from "@/actions/saved.actions";
import { useToast } from "@/hooks/use-toast";

interface SavedTimetablesClientProps {
  initialSavedList: any[];
}

export function SavedTimetablesClient({ initialSavedList }: SavedTimetablesClientProps) {
  const { toast } = useToast();
  const [savedList, setSavedList] = useState(initialSavedList);
  const [savingId, setSavingId] = useState<string | null>(null);

  const handleSaveToggle = async (timetableId: string) => {
    setSavingId(timetableId);
    try {
      await unsaveTimetable(timetableId);
      setSavedList((prev) => prev.filter((item) => item.timetable._id !== timetableId));
      toast({
        title: "Removed from saved",
        description: "Timetable has been removed from your saved list.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Action failed",
        description: "Could not remove timetable from favorites.",
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Saved Timetables</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Access your favorited public schedules and references instantly.
        </p>
      </div>

      {savedList.length === 0 ? (
        <EmptyState
          title="No saved timetables"
          description="Timetables you bookmark on the Explore page will appear here for quick access."
          icon={<Bookmark className="w-6 h-6" />}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {savedList.map((item) => (
            <TimetableCard
              key={item._id}
              timetable={item.timetable}
              isSaved={true}
              onSaveToggle={handleSaveToggle}
              isSaving={savingId === item.timetable._id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
