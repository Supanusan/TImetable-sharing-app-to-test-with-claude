import Link from "next/link";
import { GraduationCap, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center p-8">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
        <GraduationCap className="w-8 h-8 text-primary" />
      </div>
      <h1 className="text-5xl font-bold tracking-tight text-foreground mb-3">404</h1>
      <h2 className="text-xl font-semibold text-foreground mb-2">Page not found</h2>
      <p className="text-sm text-muted-foreground max-w-sm mb-8 leading-relaxed">
        The page or timetable you are looking for doesn&apos;t exist or may have been removed. Check the link and try again.
      </p>
      <Link href="/">
        <Button className="gap-2 font-semibold shadow-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Button>
      </Link>
    </div>
  );
}
