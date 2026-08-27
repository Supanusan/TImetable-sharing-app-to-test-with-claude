"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, AlertTriangle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUIStore } from "@/store/ui.store";
import { useToast } from "@/hooks/use-toast";
import { entrySchema, type EntryInput } from "@/schemas/entry.schema";
import { addEntry, updateEntry, checkConflict } from "@/actions/entry.actions";
import { DAYS, TIME_SLOTS } from "@/constants/days";
import { EVENT_COLORS } from "@/constants/colors";
import { cn } from "@/lib/utils";

interface AddClassModalProps {
  timetableId: string;
  onSuccess?: () => void;
}

export function AddClassModal({ timetableId, onSuccess }: AddClassModalProps) {
  const { toast } = useToast();
  const { isAddClassOpen, closeAddClass, editingEntry, activeDay } = useUIStore();
  
  const [isLoading, setIsLoading] = useState(false);
  const [conflictWarning, setConflictWarning] = useState<any[] | null>(null);
  const [pendingData, setPendingData] = useState<EntryInput | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EntryInput>({
    resolver: zodResolver(entrySchema),
    defaultValues: {
      courseCode: "",
      courseName: "",
      lecturer: "",
      day: activeDay as any,
      startTime: "09:00",
      endTime: "10:00",
      location: "",
      color: "indigo",
      description: "",
    },
  });

  const selectedColor = watch("color");
  const selectedDay = watch("day");

  // Sync with store state (edit mode or default day)
  useEffect(() => {
    if (isAddClassOpen) {
      setConflictWarning(null);
      setPendingData(null);
      if (editingEntry) {
        reset({
          courseCode: editingEntry.courseCode,
          courseName: editingEntry.courseName,
          lecturer: editingEntry.lecturer || "",
          day: editingEntry.day,
          startTime: editingEntry.startTime,
          endTime: editingEntry.endTime,
          location: editingEntry.location || "",
          color: editingEntry.color,
          description: editingEntry.description || "",
        });
      } else {
        reset({
          courseCode: "",
          courseName: "",
          lecturer: "",
          day: activeDay as any,
          startTime: "09:00",
          endTime: "10:00",
          location: "",
          color: "indigo",
          description: "",
        });
      }
    }
  }, [isAddClassOpen, editingEntry, activeDay, reset]);

  const handleFormSubmit = async (data: EntryInput, ignoreConflict = false) => {
    setIsLoading(true);
    try {
      if (!ignoreConflict) {
        // Run conflict detection on the server first
        const conflicts = await checkConflict(
          timetableId,
          { day: data.day, startTime: data.startTime, endTime: data.endTime },
          editingEntry?._id
        );

        if (conflicts.length > 0) {
          setConflictWarning(conflicts);
          setPendingData(data);
          setIsLoading(false);
          return;
        }
      }

      // Execute Save or Edit Action
      if (editingEntry) {
        await updateEntry(editingEntry._id, data, true);
        toast({
          title: "Class updated",
          description: "Successfully updated class details.",
        });
      } else {
        await addEntry(timetableId, data, true);
        toast({
          title: "Class added",
          description: "Successfully added class to your timetable.",
        });
      }

      closeAddClass();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Action failed",
        description: err.message || "Failed to save class details.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForceSave = () => {
    if (pendingData) {
      handleFormSubmit(pendingData, true);
    }
  };

  return (
    <Dialog open={isAddClassOpen} onOpenChange={(open) => !open && closeAddClass()}>
      <DialogContent className="max-w-md w-full sm:rounded-xl">
        <DialogHeader>
          <DialogTitle>{editingEntry ? "Edit Class" : "Add Class"}</DialogTitle>
          <DialogDescription>
            Input lecture, lab or seminar details to organize your schedule.
          </DialogDescription>
        </DialogHeader>

        {conflictWarning ? (
          /* Conflict warning UI */
          <div className="space-y-4 py-2">
            <div className="p-4 rounded-lg bg-amber-500/10 text-amber-600 border border-amber-500/20 flex gap-3 text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <div>
                <h4 className="font-bold">Schedule Conflict Detected</h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  The selected slot overlaps with other classes on your calendar:
                </p>
                <div className="mt-3 space-y-1 bg-background/50 border rounded p-2">
                  {conflictWarning.map((c: any) => (
                    <div key={c._id} className="text-xs font-semibold">
                      • {c.courseCode} ({c.startTime} – {c.endTime}) — {c.location || "No Room"}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <DialogFooter className="gap-2 sm:gap-0 mt-4">
              <Button variant="outline" onClick={() => setConflictWarning(null)}>
                Modify Time
              </Button>
              <Button variant="destructive" onClick={handleForceSave} disabled={isLoading}>
                {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Add Anyway
              </Button>
            </DialogFooter>
          </div>
        ) : (
          /* Main fields form */
          <form onSubmit={handleSubmit((d) => handleFormSubmit(d as EntryInput))} className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="courseCode">Course Code</Label>
                <Input
                  id="courseCode"
                  placeholder="ICT2109"
                  {...register("courseCode")}
                  className={errors.courseCode ? "border-destructive focus-visible:ring-destructive" : ""}
                />
                {errors.courseCode && (
                  <p className="text-[10px] text-destructive">{errors.courseCode.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="courseName">Course Name</Label>
                <Input
                  id="courseName"
                  placeholder="Database Systems"
                  {...register("courseName")}
                  className={errors.courseName ? "border-destructive focus-visible:ring-destructive" : ""}
                />
                {errors.courseName && (
                  <p className="text-[10px] text-destructive">{errors.courseName.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="lecturer">Lecturer</Label>
                <Input id="lecturer" placeholder="Dr. John" {...register("lecturer")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="Lab 02" {...register("location")} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="day">Day</Label>
              <select
                id="day"
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                {...register("day")}
              >
                {DAYS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="startTime">Start Time</Label>
                <select
                  id="startTime"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  {...register("startTime")}
                >
                  {TIME_SLOTS.slice(0, -1).map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="endTime">End Time</Label>
                <select
                  id="endTime"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  {...register("endTime")}
                >
                  {TIME_SLOTS.slice(1).map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
                {errors.endTime && (
                  <p className="text-[10px] text-destructive">{errors.endTime.message}</p>
                )}
              </div>
            </div>

            {/* Custom Color badges */}
            <div className="space-y-1.5">
              <Label>Category Color</Label>
              <div className="flex gap-2.5 flex-wrap">
                {EVENT_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setValue("color", c.id)}
                    className={cn(
                      "w-6 h-6 rounded-full border flex items-center justify-center transition-transform active:scale-95",
                      c.dot,
                      selectedColor === c.id
                        ? "ring-2 ring-primary ring-offset-2 scale-110"
                        : "opacity-85 border-transparent"
                    )}
                    aria-label={`Select ${c.label}`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Reading chapters 1-4 before class."
                rows={2}
                {...register("description")}
              />
            </div>

            <DialogFooter className="gap-2 sm:gap-0 mt-4">
              <Button type="button" variant="outline" onClick={closeAddClass} disabled={isLoading}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingEntry ? "Save Changes" : "Add Class"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
