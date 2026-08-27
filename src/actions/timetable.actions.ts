"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import * as TimetableService from "@/services/timetable.service";
import { createTimetableSchema, updateTimetableSchema } from "@/schemas/timetable.schema";

async function getSessionUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized: Please sign in");
  }
  return session.user;
}

export async function createTimetable(formData: any) {
  const user = await getSessionUser();
  const validated = createTimetableSchema.parse(formData);
  const result = await TimetableService.createTimetable(user.id, validated);
  revalidatePath("/dashboard");
  revalidatePath("/timetable");
  return result;
}

export async function getMyTimetables() {
  const user = await getSessionUser();
  return await TimetableService.getUserTimetables(user.id);
}

export async function getTimetableById(id: string) {
  const user = await getSessionUser();
  return await TimetableService.getTimetableById(id, user.id);
}

export async function getTimetableByShareId(shareId: string) {
  // Public action, session check is optional
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return await TimetableService.getTimetableByShareId(shareId, session?.user?.id);
}

export async function updateTimetable(id: string, formData: any) {
  const user = await getSessionUser();
  const validated = updateTimetableSchema.parse(formData);
  const result = await TimetableService.updateTimetable(id, user.id, validated);
  revalidatePath(`/timetable/${id}`);
  revalidatePath("/dashboard");
  revalidatePath("/timetable");
  return result;
}

export async function deleteTimetable(id: string) {
  const user = await getSessionUser();
  const result = await TimetableService.deleteTimetable(id, user.id);
  revalidatePath("/dashboard");
  revalidatePath("/timetable");
  return result;
}
