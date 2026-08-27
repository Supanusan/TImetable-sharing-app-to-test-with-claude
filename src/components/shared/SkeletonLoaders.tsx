import { Skeleton } from "@/components/ui/skeleton";

export function TimetableGridSkeleton() {
  const hours = 8;
  const days = 5;

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      {/* Header */}
      <div className="grid border-b bg-muted/40 h-10" style={{ gridTemplateColumns: `80px repeat(${days}, 1fr)` }}>
        <div className="border-r flex items-center justify-center">
          <Skeleton className="h-3 w-8" />
        </div>
        {Array.from({ length: days }).map((_, i) => (
          <div key={i} className="border-r last:border-r-0 flex items-center justify-center">
            <Skeleton className="h-3 w-12" />
          </div>
        ))}
      </div>

      {/* Body rows */}
      {Array.from({ length: hours }).map((_, rowIdx) => (
        <div key={rowIdx} className="grid border-b last:border-b-0" style={{ gridTemplateColumns: `80px repeat(${days}, 1fr)`, height: 64 }}>
          <div className="border-r flex items-start justify-center pt-2">
            <Skeleton className="h-3 w-10" />
          </div>
          {Array.from({ length: days }).map((_, colIdx) => (
            <div key={colIdx} className="border-r last:border-r-0 p-1.5">
              {/* Randomly show a class block in some cells */}
              {(rowIdx + colIdx) % 5 === 0 && (
                <Skeleton className="h-full w-full rounded-md opacity-60" />
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <div className="space-y-2 pb-6 border-b">
        <Skeleton className="h-8 w-52" />
        <Skeleton className="h-3 w-40" />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border rounded-xl p-5 bg-card flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-2.5 w-24" />
              <Skeleton className="h-7 w-12" />
              <Skeleton className="h-2.5 w-20" />
            </div>
            <Skeleton className="w-10 h-10 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Today's classes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Skeleton className="h-48 rounded-xl" />
        <div className="lg:col-span-2 border rounded-xl p-5 bg-card space-y-3">
          <div className="flex justify-between pb-3 border-b">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-12 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExploreGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="border rounded-xl p-5 bg-card space-y-4">
          <div className="flex justify-between">
            <div className="space-y-2 flex-1 pr-4">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
            <Skeleton className="w-8 h-8 rounded-lg" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-5 w-16 rounded" />
            <Skeleton className="h-5 w-12 rounded" />
          </div>
          <div className="flex items-center justify-between pt-3 border-t">
            <div className="flex items-center gap-2">
              <Skeleton className="w-6 h-6 rounded-full" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="h-7 w-24 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="space-y-2">
        <Skeleton className="h-7 w-44" />
        <Skeleton className="h-3 w-60" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border rounded-xl p-6 bg-card flex flex-col items-center gap-4">
          <Skeleton className="w-24 h-24 rounded-full" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-40" />
        </div>

        <div className="md:col-span-2 border rounded-xl p-6 bg-card space-y-4">
          <Skeleton className="h-5 w-40" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
