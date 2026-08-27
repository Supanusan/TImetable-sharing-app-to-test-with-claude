import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { getSavedTimetables } from "@/services/saved.service";
import { SavedTimetablesClient } from "./SavedTimetablesClient";

export const metadata = {
  title: "Saved Timetables",
  description: "View and manage public timetables you have saved to your dashboard.",
};

export default async function SavedPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) return null;

  await connectDB();
  const savedList = await getSavedTimetables(session.user.id);

  return (
    <SavedTimetablesClient
      initialSavedList={JSON.parse(JSON.stringify(savedList))}
    />
  );
}
