import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";
import TimetableEntryModel from "@/models/TimetableEntry";
import UserModel from "@/models/User";
import SavedTimetableModel from "@/models/SavedTimetable";
import { PublicTimetableViewClient } from "./PublicTimetableViewClient";

export async function generateMetadata({ params }: { params: { shareId: string } }) {
  const { shareId } = await params;
  await connectDB();
  const timetable = await TimetableModel.findOne({ shareId });
  
  return {
    title: timetable ? `${timetable.name} — Shared Timetable` : "Shared Timetable",
    description: timetable?.description || "View and copy this shared university timetable schedule.",
  };
}

export default async function PublicTimetablePage({
  params,
}: {
  params: { shareId: string };
}) {
  const { shareId } = await params;
  await connectDB();

  // Load public timetable and populate owner info
  const timetable = await TimetableModel.findOne({ shareId }).populate("owner", "name image university isPublicProfile");
  if (!timetable) {
    notFound();
  }

  // Get active session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const viewerId = session?.user?.id;
  const isOwner = timetable.owner._id.toString() === viewerId;

  // Check if private and not owner
  if (!timetable.isPublic && !isOwner) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="max-w-md w-full border rounded-xl p-6 bg-card text-center space-y-3">
          <h2 className="text-lg font-bold text-foreground">Private Timetable</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The owner has set this timetable to private. You cannot view it unless you are logged in as the owner.
          </p>
        </div>
      </div>
    );
  }

  // Load entries
  const dbEntries = await TimetableEntryModel.find({ timetable: timetable._id }).sort({ startTime: 1 });
  const entries = JSON.parse(JSON.stringify(dbEntries));

  // If viewer is logged in, load their timetables for the import destination option
  let viewerTimetables: any[] = [];
  let initialIsSaved = false;
  if (viewerId) {
    const [dbUserTimetables, savedRecord] = await Promise.all([
      TimetableModel.find({ owner: viewerId }),
      SavedTimetableModel.findOne({ user: viewerId, timetable: timetable._id }),
    ]);
    viewerTimetables = JSON.parse(JSON.stringify(dbUserTimetables));
    initialIsSaved = !!savedRecord;
  }

  // Increment view count asynchronously
  TimetableModel.updateOne({ _id: timetable._id }, { $inc: { viewCount: 1 } }).exec().catch(() => {});

  return (
    <PublicTimetableViewClient
      timetable={JSON.parse(JSON.stringify(timetable))}
      entries={entries}
      isOwner={isOwner}
      isAuthenticated={!!viewerId}
      userTimetables={viewerTimetables}
      initialIsSaved={initialIsSaved}
    />
  );
}
