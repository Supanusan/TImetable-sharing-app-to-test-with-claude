"use client";

import React, { useEffect, useState } from "react";
import {
  Plus,
  Calendar,
  Share2,
  Settings2,
  Trash2,
  Loader2,
  Eye,
  EyeOff,
  Check,
} from "lucide-react";
import { getMyTimetables, createTimetable, updateTimetable, deleteTimetable } from "@/actions/timetable.actions";
import { getTimetableEntries, duplicateEntry, deleteEntry } from "@/actions/entry.actions";
import { useUIStore } from "@/store/ui.store";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingState } from "@/components/shared/LoadingState";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { TimetableGrid } from "@/components/timetable/TimetableGrid";
import { TimetableMobile } from "@/components/timetable/TimetableMobile";
import { AddClassModal } from "@/components/timetable/AddClassModal";
import { SharePanel } from "@/components/timetable/SharePanel";

export default function MyTimetablePage() {
  const { toast } = useToast();
  const { showWeekend, toggleWeekend, openAddClass } = useUIStore();

  const [timetables, setTimetables] = useState<any[]>([]);
  const [activeTimetable, setActiveTimetable] = useState<any | null>(null);
  const [entries, setEntries] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEntriesLoading, setIsEntriesLoading] = useState(false);

  // Dialog states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Form states for Create/Edit
  const [name, setName] = useState("");
  const [university, setUniversity] = useState("");
  const [faculty, setFaculty] = useState("");
  const [department, setDepartment] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [semester, setSemester] = useState("");
  const [batch, setBatch] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(false);

  // Fetch timetables on mount
  const loadTimetables = async (selectId?: string) => {
    try {
      const list = await getMyTimetables();
      setTimetables(list);
      if (list.length > 0) {
        // Choose active timetable: selected one, or matching selectId, or first one
        const active = selectId
          ? list.find((t: any) => t._id === selectId)
          : list[0];
        setActiveTimetable(active || list[0]);
      } else {
        setActiveTimetable(null);
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Load failed",
        description: "Could not fetch your timetables.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTimetables();
  }, []);

  // Fetch entries for active timetable
  useEffect(() => {
    if (!activeTimetable) {
      setEntries([]);
      return;
    }

    const loadEntries = async () => {
      setIsEntriesLoading(true);
      try {
        const list = await getTimetableEntries(activeTimetable._id);
        setEntries(list);
      } catch (err) {
        toast({
          variant: "destructive",
          title: "Load failed",
          description: "Could not fetch classes for this timetable.",
        });
      } finally {
        setIsEntriesLoading(false);
      }
    };

    loadEntries();
  }, [activeTimetable]);

  const handleCreateTimetable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      const created = await createTimetable({
        name,
        university,
        faculty,
        department,
        academicYear,
        semester,
        batch,
        description,
        isPublic,
      });
      toast({
        title: "Timetable created",
        description: `Successfully created "${name}".`,
      });
      setIsCreateOpen(false);
      resetForm();
      await loadTimetables(created._id);
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Creation failed",
        description: err.message || "Failed to create timetable.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditTimetable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTimetable || !name.trim()) return;

    setIsSubmitting(true);
    try {
      const updated = await updateTimetable(activeTimetable._id, {
        name,
        university,
        faculty,
        department,
        academicYear,
        semester,
        batch,
        description,
        isPublic,
      });
      toast({
        title: "Timetable updated",
        description: "Successfully updated timetable details.",
      });
      setIsEditOpen(false);
      await loadTimetables(updated._id);
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Update failed",
        description: err.message || "Failed to update timetable details.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTimetable = async () => {
    if (!activeTimetable) return;

    setIsDeleting(true);
    try {
      await deleteTimetable(activeTimetable._id);
      toast({
        title: "Timetable deleted",
        description: "Successfully removed timetable.",
      });
      setIsDeleteOpen(false);
      await loadTimetables();
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Delete failed",
        description: "Failed to delete timetable.",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDuplicateEntry = async (entryId: string) => {
    try {
      // Find current entry's day to target next day
      const entry = entries.find((e) => e._id === entryId);
      if (!entry) return;
      
      const dayList = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
      const currentIdx = dayList.indexOf(entry.day);
      const nextDay = dayList[(currentIdx + 1) % 7];

      await duplicateEntry(entryId, nextDay);
      toast({
        title: "Class duplicated",
        description: `Successfully duplicated class to ${nextDay}.`,
      });
      
      // Refresh entries
      const list = await getTimetableEntries(activeTimetable._id);
      setEntries(list);
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Duplication failed",
        description: err.message || "Failed to duplicate class.",
      });
    }
  };

  const handleDeleteEntry = async (entryId: string) => {
    try {
      await deleteEntry(entryId);
      toast({
        title: "Class deleted",
        description: "Class successfully removed from schedule.",
      });
      setEntries((prev) => prev.filter((e) => e._id !== entryId));
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Delete failed",
        description: "Failed to remove class.",
      });
    }
  };

  const openEditDialog = () => {
    if (!activeTimetable) return;
    setName(activeTimetable.name);
    setUniversity(activeTimetable.university || "");
    setFaculty(activeTimetable.faculty || "");
    setDepartment(activeTimetable.department || "");
    setAcademicYear(activeTimetable.academicYear || "");
    setSemester(activeTimetable.semester || "");
    setBatch(activeTimetable.batch || "");
    setDescription(activeTimetable.description || "");
    setIsPublic(activeTimetable.isPublic);
    setIsEditOpen(true);
  };

  const resetForm = () => {
    setName("");
    setUniversity("");
    setFaculty("");
    setDepartment("");
    setAcademicYear("");
    setSemester("");
    setBatch("");
    setDescription("");
    setIsPublic(false);
  };

  if (isLoading) {
    return <LoadingState message="Loading your schedules..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Timetable</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Create, edit, duplicate, and share your university classes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {timetables.length > 0 && (
            <Button onClick={() => setIsCreateOpen(true)} size="sm" variant="outline" className="font-semibold gap-1.5 text-xs">
              <Plus className="w-4 h-4" /> New Timetable
            </Button>
          )}
        </div>
      </div>

      {timetables.length === 0 ? (
        /* Empty State */
        <EmptyState
          title="No timetables found"
          description="Create your first timetable to start adding lectures, labs, and managing your weekly schedule."
          actionText="Create Timetable"
          onAction={() => setIsCreateOpen(true)}
          icon={<Calendar className="w-6 h-6" />}
        />
      ) : (
        /* Timetable workspace */
        <div className="space-y-4">
          {/* Top workspace toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-muted/20 border rounded-xl p-3.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              {/* Select dropdown */}
              <select
                value={activeTimetable?._id || ""}
                onChange={(e) => {
                  const selected = timetables.find((t) => t._id === e.target.value);
                  setActiveTimetable(selected || null);
                }}
                className="h-9 px-3 rounded-lg border border-input bg-background text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-ring"
              >
                {timetables.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.name}
                  </option>
                ))}
              </select>

              {/* Scope badge */}
              {activeTimetable && (
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border bg-background text-xs font-semibold">
                  {activeTimetable.isPublic ? (
                    <>
                      <Eye className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-[10px]">Public Link Active</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-[10px]">Private View Only</span>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Weekend Toggle */}
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "font-semibold text-xs gap-1.5 h-9",
                  showWeekend && "bg-primary/10 border-primary/20 text-primary hover:bg-primary/15"
                )}
                onClick={toggleWeekend}
              >
                Show Weekend
              </Button>

              {/* Share button */}
              <Button
                variant="outline"
                size="sm"
                className="font-semibold text-xs gap-1.5 h-9"
                onClick={() => setIsShareOpen(true)}
              >
                <Share2 className="w-4 h-4" /> Share
              </Button>

              {/* Settings button */}
              <Button
                variant="outline"
                size="sm"
                className="font-semibold text-xs gap-1.5 h-9"
                onClick={openEditDialog}
              >
                <Settings2 className="w-4 h-4" /> Edit Details
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="font-semibold text-xs gap-1.5 text-destructive hover:bg-destructive/10 hover:text-destructive h-9"
                onClick={() => setIsDeleteOpen(true)}
              >
                <Trash2 className="w-4 h-4" /> Delete
              </Button>

              <div className="h-6 w-px bg-border hidden sm:block mx-1" />

              {/* Add Class button */}
              <Button onClick={() => openAddClass()} size="sm" className="font-semibold gap-1.5 h-9 text-xs shadow-sm">
                <Plus className="w-4 h-4" /> Add Class
              </Button>
            </div>
          </div>

          {/* Timetable view content */}
          {isEntriesLoading ? (
            <LoadingState message="Updating calendar grid..." />
          ) : (
            <div className="relative">
              {/* Desktop view */}
              <div className="hidden lg:block">
                <TimetableGrid
                  entries={entries}
                  onDuplicate={handleDuplicateEntry}
                  onDelete={handleDeleteEntry}
                />
              </div>

              {/* Mobile view */}
              <div className="block lg:hidden">
                <TimetableMobile entries={entries} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Create Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent className="max-w-md w-full sm:rounded-xl">
          <DialogHeader>
            <DialogTitle>New Timetable</DialogTitle>
            <DialogDescription>
              Create a timetable grid for your current semester lectures.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateTimetable} className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Timetable Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Semester 1 — CSE"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="univ">University</Label>
                <Input
                  id="univ"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="MIT"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="faculty">Faculty</Label>
                <Input
                  id="faculty"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  placeholder="Engineering"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="dept">Department</Label>
                <Input
                  id="dept"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Computer Science"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="year">Academic Year</Label>
                <Input
                  id="year"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="2026/2027"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="sem">Semester</Label>
                <Input
                  id="sem"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  placeholder="Semester 3"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="batch">Batch</Label>
                <Input
                  id="batch"
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  placeholder="Batch B"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="desc">Description</Label>
              <Textarea
                id="desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional notes or schedules outline"
                rows={2}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border p-3.5 bg-muted/20">
              <div className="space-y-0.5">
                <Label className="text-sm font-semibold">Make Timetable Public</Label>
                <p className="text-[11px] text-muted-foreground">
                  Allow anyone with the link to view this timetable.
                </p>
              </div>
              <Switch checked={isPublic} onCheckedChange={setIsPublic} />
            </div>

            <DialogFooter className="gap-2 sm:gap-0 mt-4">
              <Button type="button" variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Create Timetable
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-md w-full sm:rounded-xl">
          <DialogHeader>
            <DialogTitle>Edit Timetable Details</DialogTitle>
            <DialogDescription>
              Update labels, metadata, and visibility scopes.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleEditTimetable} className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="editName">Timetable Name</Label>
              <Input
                id="editName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Semester 1 — CSE"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="editUniv">University</Label>
                <Input
                  id="editUniv"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder="MIT"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="editFaculty">Faculty</Label>
                <Input
                  id="editFaculty"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  placeholder="Engineering"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="editDept">Department</Label>
                <Input
                  id="editDept"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Computer Science"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="editYear">Academic Year</Label>
                <Input
                  id="editYear"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="2026/2027"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="editSem">Semester</Label>
                <Input
                  id="editSem"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  placeholder="Semester 3"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="editBatch">Batch</Label>
                <Input
                  id="editBatch"
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  placeholder="Batch B"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="editDesc">Description</Label>
              <Textarea
                id="editDesc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional notes"
                rows={2}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border p-3.5 bg-muted/20">
              <div className="space-y-0.5">
                <Label className="text-sm font-semibold">Make Timetable Public</Label>
                <p className="text-[11px] text-muted-foreground">
                  Allow anyone with the link to view this timetable.
                </p>
              </div>
              <Switch checked={isPublic} onCheckedChange={setIsPublic} />
            </div>

            <DialogFooter className="gap-2 sm:gap-0 mt-4">
              <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Share Dialog */}
      {activeTimetable && (
        <Dialog open={isShareOpen} onOpenChange={setIsShareOpen}>
          <DialogContent className="max-w-md w-full sm:rounded-xl">
            <DialogHeader>
              <DialogTitle>Share Timetable</DialogTitle>
              <DialogDescription>
                Distribute your class timetable link or QR code.
              </DialogDescription>
            </DialogHeader>

            <SharePanel
              timetable={activeTimetable}
              onUpdateVisibility={async (isPub) => {
                try {
                  const updated = await updateTimetable(activeTimetable._id, {
                    ...activeTimetable,
                    isPublic: isPub,
                  });
                  await loadTimetables(updated._id);
                  toast({
                    title: "Visibility updated",
                    description: isPub
                      ? "Timetable is now public and shareable."
                      : "Timetable is now private.",
                  });
                } catch (err) {
                  toast({
                    variant: "destructive",
                    title: "Error",
                    description: "Failed to update visibility.",
                  });
                }
              }}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      {activeTimetable && (
        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <DialogContent className="max-w-md w-full sm:rounded-xl">
            <DialogHeader>
              <DialogTitle className="text-destructive flex items-center gap-2">
                <Trash2 className="w-5 h-5" /> Delete Timetable
              </DialogTitle>
              <DialogDescription>
                Are you sure you want to delete <strong>&ldquo;{activeTimetable.name}&rdquo;</strong>?
                This action is permanent. All classes scheduled inside this timetable will be permanently deleted.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="gap-2 sm:gap-0 mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDeleteOpen(false)}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={handleDeleteTimetable}
                disabled={isDeleting}
                className="font-semibold"
              >
                {isDeleting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Delete Permanently
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* AddClassModal Form */}
      {activeTimetable && (
        <AddClassModal
          timetableId={activeTimetable._id}
          onSuccess={async () => {
            const list = await getTimetableEntries(activeTimetable._id);
            setEntries(list);
          }}
        />
      )}
    </div>
  );
}
