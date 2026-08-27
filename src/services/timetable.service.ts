import { customAlphabet } from "nanoid";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";
import TimetableEntryModel from "@/models/TimetableEntry";
import SavedTimetableModel from "@/models/SavedTimetable";
import type { CreateTimetableInput, UpdateTimetableInput } from "@/schemas/timetable.schema";

const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const generateShareId = customAlphabet(alphabet, 12);

export async function createTimetable(ownerId: string, data: CreateTimetableInput) {
  await connectDB();
  const shareId = generateShareId();
  
  const timetable = await TimetableModel.create({
    ...data,
    owner: ownerId,
    shareId,
  });

  return JSON.parse(JSON.stringify(timetable));
}

export async function getUserTimetables(ownerId: string) {
  await connectDB();
  const timetables = await TimetableModel.find({ owner: ownerId }).sort({ createdAt: -1 });
  return JSON.parse(JSON.stringify(timetables));
}

export async function getTimetableById(id: string, userId?: string) {
  await connectDB();
  const timetable = await TimetableModel.findById(id);
  if (!timetable) return null;

  // If it's private, only the owner can view it
  if (!timetable.isPublic && timetable.owner.toString() !== userId) {
    throw new Error("Unauthorized access to private timetable");
  }

  return JSON.parse(JSON.stringify(timetable));
}

export async function getTimetableByShareId(shareId: string, userId?: string) {
  await connectDB();
  const timetable = await TimetableModel.findOne({ shareId }).populate("owner", "name image university");
  if (!timetable) return null;

  // Check if private and not owner
  if (!timetable.isPublic && timetable.owner._id.toString() !== userId) {
    throw new Error("Unauthorized access to private timetable");
  }

  // Note: view count increment is handled by the page route to avoid double-counting

  return JSON.parse(JSON.stringify(timetable));
}

export async function updateTimetable(id: string, ownerId: string, data: UpdateTimetableInput) {
  await connectDB();
  const timetable = await TimetableModel.findById(id);
  if (!timetable) throw new Error("Timetable not found");

  if (timetable.owner.toString() !== ownerId) {
    throw new Error("Unauthorized to edit this timetable");
  }

  const updated = await TimetableModel.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true }
  );

  return JSON.parse(JSON.stringify(updated));
}

export async function deleteTimetable(id: string, ownerId: string) {
  await connectDB();
  const timetable = await TimetableModel.findById(id);
  if (!timetable) throw new Error("Timetable not found");

  if (timetable.owner.toString() !== ownerId) {
    throw new Error("Unauthorized to delete this timetable");
  }

  // Delete timetable, entries, and saved records
  await TimetableModel.deleteOne({ _id: id });
  await TimetableEntryModel.deleteMany({ timetable: id });
  await SavedTimetableModel.deleteMany({ timetable: id });

  return { success: true };
}
