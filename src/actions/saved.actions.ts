"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import * as SavedService from "@/services/saved.service";

async function getSessionUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized: Please sign in");
  }
  return session.user;
}

export async function saveTimetable(timetableId: string) {
  const user = await getSessionUser();
  const result = await SavedService.saveTimetable(user.id, timetableId);
  revalidatePath("/saved");
  return result;
}

export async function unsaveTimetable(timetableId: string) {
  const user = await getSessionUser();
  const result = await SavedService.unsaveTimetable(user.id, timetableId);
  revalidatePath("/saved");
  return result;
}

export async function getSavedTimetables() {
  const user = await getSessionUser();
  return await SavedService.getSavedTimetables(user.id);
}

export async function getImportPreview(sourceTimetableId: string, destinationTimetableId: string) {
  const user = await getSessionUser();
  return await SavedService.getImportPreview(user.id, sourceTimetableId, destinationTimetableId);
}

export async function executeImport(destinationTimetableId: string, entriesData: any[]) {
  const user = await getSessionUser();
  const result = await SavedService.executeImport(user.id, destinationTimetableId, entriesData);
  revalidatePath("/timetable");
  revalidatePath(`/timetable/${destinationTimetableId}`);
  return result;
}
