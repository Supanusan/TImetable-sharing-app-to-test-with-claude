import React from "react";
import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background">
      {/* Form Area */}
      <div className="lg:col-span-6 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="absolute top-8 left-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-base tracking-tight">Timetable</span>
          </Link>
        </div>
        <div className="mx-auto w-full max-w-sm">
          {children}
        </div>
      </div>

      {/* Hero Display Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-zinc-950 p-12 flex-col justify-between overflow-hidden">
        {/* Subtle glowing orb */}
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-primary/20 blur-[100px] rounded-full" />
        
        <div className="relative z-10 flex items-center gap-2 text-zinc-50">
          <div className="w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-zinc-300" />
          </div>
          <span className="font-semibold text-base tracking-tight">Timetable Sharing</span>
        </div>

        <div className="relative z-10 space-y-6 max-w-md">
          <h2 className="text-3xl font-bold text-zinc-50 leading-tight">
            Manage and share your university schedule with ease.
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Create clean interactive calendar grids, detect double-booked lectures, and coordinate group project slots with classmates instantly.
          </p>
        </div>

        <div className="relative z-10 border-t border-zinc-800 pt-6">
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Timetable Sharing. Premium UI Kit.
          </p>
        </div>
      </div>
    </div>
  );
}
