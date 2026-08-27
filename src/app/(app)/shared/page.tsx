import { headers } from "next/headers";
import Link from "next/link";
import { Share2, Calendar, Eye, ExternalLink } from "lucide-react";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Shared Timetables",
  description: "View schedules you are sharing with others.",
};

export default async function SharedTimetablesPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) return null;

  await connectDB();
  const shared = await TimetableModel.find({
    owner: session.user.id,
    isPublic: true,
  }).sort({ updatedAt: -1 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Shared Timetables</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage schedules that you have published public access links for.
        </p>
      </div>

      {shared.length === 0 ? (
        <EmptyState
          title="No shared timetables"
          description="You haven't set any of your timetables to public yet. Open your planner details to toggle public link access."
          actionText="Go to Planner"
          href="/timetable"
          icon={<Share2 className="w-6 h-6" />}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shared.map((t) => (
            <div
              key={t._id.toString()}
              className="p-5 border rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow flex items-center justify-between"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded bg-primary/10 text-primary shrink-0">
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-sm font-bold text-foreground truncate">{t.name}</h3>
                </div>
                <p className="text-xs text-muted-foreground font-semibold pl-8 flex items-center gap-3">
                  <span>{t.university || "University"}</span>
                  <span>•</span>
                  <span>{t.viewCount} Views</span>
                </p>
              </div>

              <Link href={`/timetable/${t.shareId}`}>
                <Button size="sm" variant="outline" className="font-semibold text-xs gap-1 h-9 shrink-0 ml-4">
                  <ExternalLink className="w-3.5 h-3.5" /> View Public
                </Button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
