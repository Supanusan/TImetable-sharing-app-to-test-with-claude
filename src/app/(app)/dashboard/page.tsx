import { headers } from "next/headers";
import Link from "next/link";
import { Plus, Calendar, GraduationCap } from "lucide-react";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";
import TimetableEntryModel from "@/models/TimetableEntry";
import SavedTimetableModel from "@/models/SavedTimetable";
import { getGreeting } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { QuickStats } from "@/components/dashboard/QuickStats";
import { TodayClasses } from "@/components/dashboard/TodayClasses";
import { RecentTimetables } from "@/components/dashboard/RecentTimetables";
import { EmptyState } from "@/components/shared/EmptyState";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Manage your university schedule, check today's classes, and share link updates.",
};

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return null;
  }

  const userId = session.user.id;
  const userName = session.user.name;

  await connectDB();

  // Load stats counts in parallel
  const [
    timetableCount,
    classesCount,
    sharedCount,
    savedCount,
    recentTimetables,
    primaryTimetable,
  ] = await Promise.all([
    TimetableModel.countDocuments({ owner: userId }),
    TimetableEntryModel.countDocuments({ owner: userId }),
    TimetableModel.countDocuments({ owner: userId, isPublic: true }),
    SavedTimetableModel.countDocuments({ user: userId }),
    TimetableModel.find({ owner: userId }).sort({ updatedAt: -1 }).limit(4),
    // Fetch user's most recently updated timetable to display as today's schedule source
    TimetableModel.findOne({ owner: userId }).sort({ updatedAt: -1 }),
  ]);

  const stats = {
    timetables: timetableCount,
    classes: classesCount,
    shared: sharedCount,
    saved: savedCount,
  };

  // Get entries of primary timetable for TodayClasses widget
  let primaryEntries: any[] = [];
  if (primaryTimetable) {
    const dbEntries = await TimetableEntryModel.find({
      timetable: primaryTimetable._id,
    });
    primaryEntries = JSON.parse(JSON.stringify(dbEntries));
  }

  const greeting = getGreeting();

  return (
    <div className="space-y-8">
      {/* Greeting top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            {greeting}, {userName.split(" ")[0]}
          </h1>
          <p className="text-xs text-muted-foreground">
            Here is your academic overview for today.
          </p>
        </div>

        {timetableCount > 0 && (
          <Link href="/timetable">
            <Button
              size="sm"
              className="font-semibold text-xs gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" /> Manage Timetable
            </Button>
          </Link>
        )}
      </div>

      {timetableCount === 0 ? (
        /* Empty State */
        <EmptyState
          title="Create your first timetable"
          description="It looks like you don't have any university schedules active. Create a new layout template to organize your classes, timings, and lecturers."
          actionText="Create Timetable"
          href="/timetable"
          icon={<Calendar className="w-6 h-6" />}
        />
      ) : (
        /* Dashboard layout widgets */
        <div className="space-y-8">
          {/* Quick numbers row */}
          <QuickStats stats={stats} />

          {/* Today's schedule cards */}
          <TodayClasses
            entries={primaryEntries}
            timetableName={primaryTimetable?.name}
          />

          {/* Recent layouts and shortcuts */}
          <RecentTimetables
            timetables={JSON.parse(JSON.stringify(recentTimetables))}
          />
        </div>
      )}
    </div>
  );
}
