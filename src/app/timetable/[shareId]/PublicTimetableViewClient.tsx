"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Share2,
  Copy,
  Eye,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  GraduationCap,
  Sparkles,
  AlertTriangle,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/store/ui.store";
import { useToast } from "@/hooks/use-toast";
import { saveTimetable, unsaveTimetable, getImportPreview, executeImport } from "@/actions/saved.actions";
import { TimetableGrid } from "@/components/timetable/TimetableGrid";
import { TimetableMobile } from "@/components/timetable/TimetableMobile";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface PublicTimetableViewClientProps {
  timetable: any;
  entries: any[];
  isOwner: boolean;
  isAuthenticated: boolean;
  userTimetables: any[];
  initialIsSaved?: boolean;
}

export function PublicTimetableViewClient({
  timetable,
  entries,
  isOwner,
  isAuthenticated,
  userTimetables,
  initialIsSaved = false,
}: PublicTimetableViewClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { showWeekend, toggleWeekend } = useUIStore();

  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [isSavingAction, setIsSavingAction] = useState(false);

  // Import Dialog states
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [destinationId, setDestinationId] = useState("");
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [importPreview, setImportPreview] = useState<{
    conflicting: any[];
    nonConflicting: any[];
  } | null>(null);
  const [isImporting, setIsImporting] = useState(false);

  const initials = timetable.owner?.name
    ?.split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleSaveToggle = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save timetables to your dashboard.",
        action: (
          <Button size="sm" onClick={() => router.push(`/login?callbackUrl=/timetable/${timetable.shareId}`)}>
            Sign In
          </Button>
        ),
      });
      return;
    }

    setIsSavingAction(true);
    try {
      if (isSaved) {
        await unsaveTimetable(timetable._id);
        setIsSaved(false);
        toast({
          title: "Removed from favorites",
          description: "This timetable has been removed from your saved list.",
        });
      } else {
        await saveTimetable(timetable._id);
        setIsSaved(true);
        toast({
          title: "Saved to favorites",
          description: "Timetable added to your dashboard shortcuts.",
        });
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Action failed",
        description: "Could not bookmark this timetable.",
      });
    } finally {
      setIsSavingAction(false);
    }
  };

  const handleCopyClick = () => {
    if (!isAuthenticated) {
      router.push(`/login?callbackUrl=/timetable/${timetable.shareId}`);
      return;
    }

    if (userTimetables.length === 0) {
      toast({
        title: "No timetables found",
        description: "Please create a timetable in your planner first before importing.",
        action: (
          <Button size="sm" onClick={() => router.push("/timetable")}>
            Go to Planner
          </Button>
        ),
      });
      return;
    }

    setDestinationId(userTimetables[0]._id);
    setImportPreview(null);
    setIsImportOpen(true);
  };

  // Run preview check when destination selection changes
  const checkImportConflicts = async (destId: string) => {
    if (!destId) return;
    setIsPreviewLoading(true);
    try {
      const preview = await getImportPreview(timetable._id, destId);
      setImportPreview(preview);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Preview failed",
        description: "Failed to compare timetables.",
      });
    } finally {
      setIsPreviewLoading(false);
    }
  };

  useEffect(() => {
    if (isImportOpen && destinationId) {
      checkImportConflicts(destinationId);
    }
  }, [isImportOpen, destinationId]);

  const executeImportAction = async (importAll: boolean) => {
    if (!importPreview) return;
    setIsImporting(true);
    try {
      const entriesToImport = importAll
        ? [
            ...importPreview.nonConflicting,
            ...importPreview.conflicting.map((c) => c.incoming),
          ]
        : importPreview.nonConflicting;

      if (entriesToImport.length === 0) {
        toast({
          title: "Nothing to import",
          description: "No classes selected for import.",
        });
        setIsImportOpen(false);
        return;
      }

      await executeImport(destinationId, entriesToImport);
      toast({
        title: "Import complete",
        description: `Successfully imported ${entriesToImport.length} classes into your schedule.`,
      });
      setIsImportOpen(false);
      router.push("/timetable");
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Import failed",
        description: "Failed to import classes.",
      });
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Brand Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between h-14 px-6 border-b bg-background/80 backdrop-blur-md shrink-0">
        <Link href={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-sm">Timetable</span>
        </Link>
        <ThemeToggleCopy isAuthenticated={isAuthenticated} />
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Back Link */}
        <div>
          <Link
            href={isAuthenticated ? "/explore" : "/"}
            className="inline-flex items-center text-xs font-semibold text-muted-foreground hover:text-foreground gap-1 mb-2"
          >
            <ChevronLeft className="w-4 h-4" /> {isAuthenticated ? "Back to Explore" : "Back to Home"}
          </Link>
        </div>

        {/* Timetable Header Card */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border rounded-xl p-5 bg-card shadow-sm">
          <div className="flex items-start gap-4">
            <Avatar className="w-12 h-12 border bg-muted">
              <AvatarImage src={timetable.owner?.image} alt={timetable.owner?.name} />
              <AvatarFallback className="text-base font-bold bg-primary/10 text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-1 min-w-0">
              <h1 className="text-xl font-bold tracking-tight text-foreground truncate">
                {timetable.name}
              </h1>
              <p className="text-xs text-muted-foreground font-semibold flex items-center gap-2 flex-wrap">
                <span>By {timetable.owner?.name}</span>
                {timetable.university && (
                  <>
                    <span>•</span>
                    <span>{timetable.university}</span>
                  </>
                )}
                {timetable.semester && (
                  <>
                    <span>•</span>
                    <span>{timetable.semester}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Weekend Toggle */}
            <Button
              variant="outline"
              size="sm"
              className={cn("h-9 font-semibold text-xs", showWeekend && "bg-primary/10 text-primary border-primary/20")}
              onClick={toggleWeekend}
            >
              Weekend
            </Button>

            {/* Favorite / bookmark button */}
            {!isOwner && (
              <Button
                variant="outline"
                size="sm"
                className="h-9 font-semibold text-xs gap-1.5"
                onClick={handleSaveToggle}
                disabled={isSavingAction}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="w-4 h-4 text-primary" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    <span>Save to Favorites</span>
                  </>
                )}
              </Button>
            )}

            {/* Copy CTA */}
            {isOwner ? (
              <Link href="/timetable">
                <Button size="sm" className="h-9 font-semibold text-xs gap-1.5 shadow-sm">
                  Edit in Planner
                </Button>
              </Link>
            ) : (
              <Button onClick={handleCopyClick} size="sm" className="h-9 font-semibold text-xs gap-1.5 shadow-sm">
                <Copy className="w-4 h-4" /> Copy to My Timetable
              </Button>
            )}
          </div>
        </div>

        {/* Timetable Grid View */}
        <div className="relative">
          {entries.length === 0 ? (
            <div className="text-center p-12 border border-dashed rounded-xl bg-card">
              <Calendar className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-semibold text-sm">Empty timetable</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                The owner hasn&apos;t added any classes to this timetable yet.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop */}
              <div className="hidden lg:block">
                <TimetableGrid entries={entries} isReadOnly />
              </div>
              {/* Mobile */}
              <div className="block lg:hidden">
                <TimetableMobile entries={entries} isReadOnly />
              </div>
            </>
          )}
        </div>
      </main>

      {/* Copy / Import Modal Dialog */}
      <Dialog open={isImportOpen} onOpenChange={setIsImportOpen}>
        <DialogContent className="max-w-md w-full sm:rounded-xl">
          <DialogHeader>
            <DialogTitle>Import Timetable</DialogTitle>
            <DialogDescription>
              Copy classes from this timetable into your own schedule grid.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="destSelect">Select Destination Timetable</Label>
              <select
                id="destSelect"
                value={destinationId}
                onChange={(e) => setDestinationId(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {userTimetables.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            {isPreviewLoading ? (
              <div className="py-8 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : (
              importPreview && (
                <div className="space-y-4">
                  {/* Conflict detection summary */}
                  {importPreview.conflicting.length > 0 ? (
                    <div className="space-y-3">
                      {/* Conflict alert box */}
                      <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-600 flex gap-2.5 text-xs">
                        <AlertTriangle className="w-4.5 h-4.5 shrink-0" />
                        <div>
                          <p className="font-bold">Overlapping Classes Detected</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">
                            {importPreview.conflicting.length} classes overlap with existing classes on your calendar.
                          </p>
                        </div>
                      </div>

                      {/* Conflict details */}
                      <div className="max-h-[140px] overflow-y-auto border rounded-lg divide-y bg-muted/10 p-1 space-y-1 text-[11px]">
                        {importPreview.conflicting.map((c, i) => (
                          <div key={i} className="p-2 space-y-1">
                            <div className="font-bold text-amber-600 flex items-center justify-between">
                              <span>Incoming: {c.incoming.courseCode}</span>
                              <span>{c.incoming.day} {c.incoming.startTime}</span>
                            </div>
                            <div className="text-muted-foreground font-semibold">
                              Clashes with: {c.existing.courseCode} ({c.existing.startTime} – {c.existing.endTime})
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Options */}
                      <DialogFooter className="flex-col sm:flex-row gap-2 mt-4">
                        <Button variant="outline" onClick={() => setIsImportOpen(false)} disabled={isImporting}>
                          Cancel
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => executeImportAction(false)}
                          disabled={isImporting || importPreview.nonConflicting.length === 0}
                          className="text-xs font-semibold"
                        >
                          Import Non-Conflicting ({importPreview.nonConflicting.length})
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={() => executeImportAction(true)}
                          disabled={isImporting}
                          className="text-xs font-semibold"
                        >
                          Import All (Resolve Later)
                        </Button>
                      </DialogFooter>
                    </div>
                  ) : (
                    /* Clear preview summary */
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex gap-2.5 text-sm">
                        <CheckCircle className="w-5 h-5 shrink-0" />
                        <div>
                          <p className="font-bold">No conflicts detected!</p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            All {importPreview.nonConflicting.length} classes are free to import.
                          </p>
                        </div>
                      </div>

                      <DialogFooter className="gap-2 sm:gap-0 mt-4">
                        <Button variant="outline" onClick={() => setIsImportOpen(false)} disabled={isImporting}>
                          Cancel
                        </Button>
                        <Button onClick={() => executeImportAction(true)} disabled={isImporting}>
                          {isImporting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                          Import Schedule
                        </Button>
                      </DialogFooter>
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* Simple Header Actions Wrapper for public view */
function ThemeToggleCopy({ isAuthenticated }: { isAuthenticated: boolean }) {
  if (isAuthenticated) {
    return (
      <Link href="/dashboard">
        <Button variant="outline" size="sm" className="h-8 text-xs font-semibold">Dashboard</Button>
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <Link href="/login">
        <Button variant="ghost" size="sm">Sign In</Button>
      </Link>
      <Link href="/register">
        <Button size="sm" className="h-8 text-xs">Sign Up</Button>
      </Link>
    </div>
  );
}
