import { TimetableGridSkeleton } from "@/components/shared/SkeletonLoaders";

export default function TimetableLoading() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-44 bg-muted rounded animate-pulse" />
          <div className="h-3.5 w-64 bg-muted rounded animate-pulse" />
        </div>
      </div>
      <div className="h-16 bg-muted/20 border rounded-xl animate-pulse" />
      <TimetableGridSkeleton />
    </div>
  );
}
