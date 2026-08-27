import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";
import SavedTimetableModel from "@/models/SavedTimetable";
import UserModel from "@/models/User";
import { ProfileClient } from "./ProfileClient";

export const metadata = {
  title: "Profile",
  description: "View and edit your academic profile and statistics.",
};

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  await connectDB();

  // Load latest user details from DB
  const user = await UserModel.findById(session.user.id);
  if (!user) return null;

  // Load counts for stats
  const [timetableCount, sharedCount, savedCount] = await Promise.all([
    TimetableModel.countDocuments({ owner: user._id }),
    TimetableModel.countDocuments({ owner: user._id, isPublic: true }),
    SavedTimetableModel.countDocuments({ user: user._id }),
  ]);

  const stats = {
    timetables: timetableCount,
    shared: sharedCount,
    saved: savedCount,
  };

  return (
    <ProfileClient user={JSON.parse(JSON.stringify(user))} stats={stats} />
  );
}
