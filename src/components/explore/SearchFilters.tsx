"use client";

import React, { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchFiltersProps {
  filters: {
    q: string;
    university: string;
    faculty: string;
    department: string;
    academicYear: string;
    semester: string;
    batch: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onClearFilters: () => void;
}

export function SearchFilters({
  filters,
  onFilterChange,
  onClearFilters,
}: SearchFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");

  return (
    <div className="space-y-3 bg-muted/20 border rounded-xl p-4">
      {/* Primary search bar */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={filters.q}
            onChange={(e) => onFilterChange("q", e.target.value)}
            placeholder="Search timetables by name or description..."
            className="pl-9 h-10 text-sm"
          />
        </div>
        
        <div className="flex gap-2 shrink-0">
          <Button
            variant="outline"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={cn("h-10 text-xs font-semibold gap-1.5", showAdvanced && "bg-primary/10 border-primary/20 text-primary")}
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={onClearFilters}
              className="h-10 text-xs font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive gap-1"
            >
              <X className="w-4 h-4" /> Clear
            </Button>
          )}
        </div>
      </div>

      {/* Advanced / collapsable filter panel */}
      {showAdvanced && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-border/60 animate-in fade-in duration-200">
          <div className="space-y-1">
            <Label htmlFor="univFilter" className="text-[10px] uppercase font-bold text-muted-foreground">University</Label>
            <Input
              id="univFilter"
              value={filters.university}
              onChange={(e) => onFilterChange("university", e.target.value)}
              placeholder="e.g. MIT"
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="facFilter" className="text-[10px] uppercase font-bold text-muted-foreground">Faculty</Label>
            <Input
              id="facFilter"
              value={filters.faculty}
              onChange={(e) => onFilterChange("faculty", e.target.value)}
              placeholder="e.g. Engineering"
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="deptFilter" className="text-[10px] uppercase font-bold text-muted-foreground">Department</Label>
            <Input
              id="deptFilter"
              value={filters.department}
              onChange={(e) => onFilterChange("department", e.target.value)}
              placeholder="e.g. Computer Sci"
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="yearFilter" className="text-[10px] uppercase font-bold text-muted-foreground">Academic Year</Label>
            <Input
              id="yearFilter"
              value={filters.academicYear}
              onChange={(e) => onFilterChange("academicYear", e.target.value)}
              placeholder="e.g. 2026/27"
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="semFilter" className="text-[10px] uppercase font-bold text-muted-foreground">Semester</Label>
            <Input
              id="semFilter"
              value={filters.semester}
              onChange={(e) => onFilterChange("semester", e.target.value)}
              placeholder="e.g. Semester 2"
              className="h-9 text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="batchFilter" className="text-[10px] uppercase font-bold text-muted-foreground">Batch</Label>
            <Input
              id="batchFilter"
              value={filters.batch}
              onChange={(e) => onFilterChange("batch", e.target.value)}
              placeholder="e.g. Batch A"
              className="h-9 text-xs"
            />
          </div>
        </div>
      )}
    </div>
  );
}
