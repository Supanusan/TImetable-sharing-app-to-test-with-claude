"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";
import * as EntryService from "@/services/entry.service";
import { entrySchema } from "@/schemas/entry.schema";
import type { EntryInput } from "@/schemas/entry.schema";

async function getSessionUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized: Please sign in");
  }
  return session.user;
}

async function getOptionalSessionUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return session?.user ?? null;
}

export async function getTimetableEntries(timetableId: string) {
  // Verify access: must be the owner of the timetable, or the timetable must be public.
  const user = await getOptionalSessionUser();
  await connectDB();

  const timetable = await TimetableModel.findById(timetableId).select(
    "owner isPublic"
  );
  if (!timetable) throw new Error("Timetable not found");

  const isOwner = user && timetable.owner.toString() === user.id;
  if (!timetable.isPublic && !isOwner) {
    throw new Error("Unauthorized: Cannot access entries of a private timetable");
  }

  return await EntryService.getTimetableEntries(timetableId);
}

export async function addEntry(
  timetableId: string,
  formData: EntryInput,
  ignoreConflict = false
) {
  const user = await getSessionUser();
  const validated = entrySchema.parse(formData);
  const result = await EntryService.addTimetableEntry(
    user.id,
    timetableId,
    validated,
    ignoreConflict
  );

  revalidatePath("/timetable");
  revalidatePath(`/timetable/${timetableId}`);
  return result;
}

export async function updateEntry(
  entryId: string,
  formData: EntryInput,
  ignoreConflict = false
) {
  const user = await getSessionUser();
  const validated = entrySchema.parse(formData);
  const result = await EntryService.updateTimetableEntry(
    user.id,
    entryId,
    validated,
    ignoreConflict
  );

  revalidatePath("/timetable");
  return result;
}

export async function deleteEntry(entryId: string) {
  const user = await getSessionUser();
  const result = await EntryService.deleteTimetableEntry(user.id, entryId);
  revalidatePath("/timetable");
  return result;
}

export async function duplicateEntry(entryId: string, targetDay?: string) {
  const user = await getSessionUser();
  const result = await EntryService.duplicateTimetableEntry(
    user.id,
    entryId,
    targetDay
  );
  revalidatePath("/timetable");
  return result;
}

export async function checkConflict(
  timetableId: string,
  entryData: { day: string; startTime: string; endTime: string },
  excludeEntryId?: string
) {
  // Check conflicts (doesn't require mutations or revalidation)
  return await EntryService.checkConflict(timetableId, entryData, excludeEntryId);
}
