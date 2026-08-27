import { ExploreGridSkeleton } from "@/components/shared/SkeletonLoaders";

export default function SavedLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-8 w-52 bg-muted rounded animate-pulse" />
        <div className="h-3 w-40 bg-muted rounded animate-pulse" />
      </div>
      <ExploreGridSkeleton />
    </div>
  );
}
