"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function SettingsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Settings Error]", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] space-y-4">
      <div className="text-center space-y-2">
        <h2 className="text-lg font-semibold text-destructive">Settings failed to load</h2>
        <p className="text-sm text-muted-foreground max-w-md">
          {error.message || "An unexpected error occurred while loading settings."}
        </p>
        {error.digest && (
          <p className="text-xs text-muted-foreground font-mono">digest: {error.digest}</p>
        )}
      </div>
      <Button onClick={reset} size="sm">Try Again</Button>
    </div>
  );
}
