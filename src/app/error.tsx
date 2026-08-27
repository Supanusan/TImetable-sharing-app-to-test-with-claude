"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center p-8">
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-6">
        <AlertTriangle className="w-8 h-8 text-destructive" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground mb-2">Something went wrong</h1>
      <p className="text-sm text-muted-foreground max-w-sm mb-8 leading-relaxed">
        An unexpected error occurred. Try refreshing the page or return to the dashboard.
      </p>
      <div className="flex gap-3">
        <Button onClick={() => reset()} variant="outline" className="gap-2 font-semibold">
          <RefreshCw className="w-4 h-4" /> Try Again
        </Button>
        <Link href="/dashboard">
          <Button className="gap-2 font-semibold shadow-sm">
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </Button>
        </Link>
      </div>
      {error.digest && (
        <p className="text-[10px] text-muted-foreground/60 mt-6 font-mono">
          Error ID: {error.digest}
        </p>
      )}
    </div>
  );
}
