"use client";

import React, { useEffect, useState, useCallback } from "react";
import { SearchFilters } from "@/components/explore/SearchFilters";
import { TimetableCard } from "@/components/explore/TimetableCard";
import { LoadingState } from "@/components/shared/LoadingState";
import { EmptyState } from "@/components/shared/EmptyState";
import { saveTimetable, unsaveTimetable, getSavedTimetables } from "@/actions/saved.actions";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Compass, Loader2 } from "lucide-react";

// Hook to debounce search inputs
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function ExplorePage() {
  const [filters, setFilters] = useState({
    q: "",
    university: "",
    faculty: "",
    department: "",
    academicYear: "",
    semester: "",
    batch: "",
  });

  const [timetables, setTimetables] = useState<any[]>([]);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMoreLoading, setIsMoreLoading] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);

  const debouncedFilters = useDebounce(filters, 400);

  // Fetch saved timetables to check bookmark states
  const loadSavedState = async () => {
    try {
      const savedList = await getSavedTimetables();
      const ids = new Set<string>(savedList.map((s: any) => s.timetable._id as string));
      setSavedIds(ids);
    } catch (err) {
      // Ignored if session is active/inactive
    }
  };

  const fetchResults = useCallback(async (pageNum: number, isLoadMore = false) => {
    if (isLoadMore) {
      setIsMoreLoading(true);
    } else {
      setIsLoading(true);
    }

    try {
      const queryParams = new URLSearchParams({
        university: debouncedFilters.university,
        faculty: debouncedFilters.faculty,
        department: debouncedFilters.department,
        academicYear: debouncedFilters.academicYear,
        semester: debouncedFilters.semester,
        batch: debouncedFilters.batch,
        q: debouncedFilters.q,
        page: pageNum.toString(),
        limit: "8",
      });

      const res = await fetch(`/api/timetables/search?${queryParams.toString()}`);
      const result = await res.json();

      if (res.ok) {
        setTimetables((prev) => (isLoadMore ? [...prev, ...result.data] : result.data));
        setTotal(result.total);
        setHasMore(result.hasMore);
      } else {
        throw new Error(result.error);
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Search failed",
        description: "Failed to search public timetables.",
      });
    } finally {
      setIsLoading(false);
      setIsMoreLoading(false);
    }
  }, [debouncedFilters]);

  // Load results on mount / filter change
  useEffect(() => {
    setPage(1);
    fetchResults(1, false);
    loadSavedState();
  }, [debouncedFilters, fetchResults]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      q: "",
      university: "",
      faculty: "",
      department: "",
      academicYear: "",
      semester: "",
      batch: "",
    });
  };

  const handleLoadMore = () => {
    if (!hasMore || isMoreLoading) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchResults(nextPage, true);
  };

  const handleSaveToggle = async (timetableId: string) => {
    setSavingId(timetableId);
    try {
      const isCurrentlySaved = savedIds.has(timetableId);
      if (isCurrentlySaved) {
        await unsaveTimetable(timetableId);
        setSavedIds((prev) => {
          const updated = new Set(prev);
          updated.delete(timetableId);
          return updated;
        });
        toast({
          title: "Removed from saved",
          description: "Timetable has been removed from your saved list.",
        });
      } else {
        await saveTimetable(timetableId);
        setSavedIds((prev) => {
          const updated = new Set(prev);
          updated.add(timetableId);
          return updated;
        });
        toast({
          title: "Saved to favorites",
          description: "Successfully added to saved timetables.",
        });
      }
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Action failed",
        description: "Could not bookmark timetable.",
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Explore Timetables</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Discover and copy public timetables created by other students.
        </p>
      </div>

      {/* Filters */}
      <SearchFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* Grid Content */}
      {isLoading ? (
        <LoadingState message="Searching public schedules..." />
      ) : timetables.length === 0 ? (
        <EmptyState
          title="No timetables found"
          description="Try broadening your keywords or adjusting filters to find other university batches."
          icon={<Compass className="w-6 h-6" />}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {timetables.map((t) => (
              <TimetableCard
                key={t._id}
                timetable={t}
                isSaved={savedIds.has(t._id)}
                onSaveToggle={handleSaveToggle}
                isSaving={savingId === t._id}
              />
            ))}
          </div>

          {/* Pagination Load More button */}
          {hasMore && (
            <div className="flex justify-center pt-4">
              <Button
                onClick={handleLoadMore}
                disabled={isMoreLoading}
                variant="outline"
                className="font-semibold text-xs h-9 px-6 shadow-sm"
              >
                {isMoreLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Load More Timetables
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
