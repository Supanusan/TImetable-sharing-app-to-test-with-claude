import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import UserModel from "@/models/User";
import { SettingsClient } from "./SettingsClient";

export const metadata = {
  title: "Settings",
  description: "Manage your appearance, privacy, and account security.",
};

export default async function SettingsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  await connectDB();
  const user = await UserModel.findById(session.user.id).select("name email isPublicProfile");
  if (!user) return null;

  return (
    <SettingsClient
      user={JSON.parse(JSON.stringify(user))}
    />
  );
}
