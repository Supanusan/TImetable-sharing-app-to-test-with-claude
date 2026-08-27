import { connectDB } from "@/lib/db";
import SavedTimetableModel from "@/models/SavedTimetable";
import TimetableModel from "@/models/Timetable";
import TimetableEntryModel from "@/models/TimetableEntry";
import { checkTimeOverlap } from "@/lib/utils";

export async function saveTimetable(userId: string, timetableId: string) {
  await connectDB();

  // Check if timetable exists and is public
  const timetable = await TimetableModel.findById(timetableId);
  if (!timetable) throw new Error("Timetable not found");
  if (!timetable.isPublic && timetable.owner.toString() !== userId) {
    throw new Error("Cannot save a private timetable");
  }

  const saved = await SavedTimetableModel.findOneAndUpdate(
    { user: userId, timetable: timetableId },
    { user: userId, timetable: timetableId },
    { upsert: true, new: true }
  );

  return JSON.parse(JSON.stringify(saved));
}

export async function unsaveTimetable(userId: string, timetableId: string) {
  await connectDB();
  await SavedTimetableModel.deleteOne({ user: userId, timetable: timetableId });
  return { success: true };
}

export async function getSavedTimetables(userId: string) {
  await connectDB();
  const saved = await SavedTimetableModel.find({ user: userId })
    .populate({
      path: "timetable",
      populate: { path: "owner", select: "name image university" },
    })
    .sort({ savedAt: -1 });
  
  // Filter out any populated timetables that became null (deleted)
  const validSaved = saved.filter((s) => s.timetable !== null);
  return JSON.parse(JSON.stringify(validSaved));
}

export async function getImportPreview(
  userId: string,
  sourceTimetableId: string,
  destinationTimetableId: string
) {
  await connectDB();

  // Validate destination ownership
  const destTimetable = await TimetableModel.findById(destinationTimetableId);
  if (!destTimetable) throw new Error("Destination timetable not found");
  if (destTimetable.owner.toString() !== userId) {
    throw new Error("Unauthorized access to destination timetable");
  }

  // Get source entries
  const sourceEntries = await TimetableEntryModel.find({ timetable: sourceTimetableId });
  // Get destination entries
  const destEntries = await TimetableEntryModel.find({ timetable: destinationTimetableId });

  const conflicting: any[] = [];
  const nonConflicting: any[] = [];

  for (const src of sourceEntries) {
    const conflicts = destEntries.filter(
      (dest) =>
        dest.day === src.day &&
        checkTimeOverlap(dest.startTime, dest.endTime, src.startTime, src.endTime)
    );

    if (conflicts.length > 0) {
      conflicting.push({
        incoming: JSON.parse(JSON.stringify(src)),
        existing: JSON.parse(JSON.stringify(conflicts[0])), // First matching conflict
      });
    } else {
      nonConflicting.push(JSON.parse(JSON.stringify(src)));
    }
  }

  return { conflicting, nonConflicting };
}

export async function executeImport(
  userId: string,
  destinationTimetableId: string,
  entriesData: any[]
) {
  await connectDB();

  // Validate destination ownership
  const destTimetable = await TimetableModel.findById(destinationTimetableId);
  if (!destTimetable) throw new Error("Destination timetable not found");
  if (destTimetable.owner.toString() !== userId) {
    throw new Error("Unauthorized access to destination timetable");
  }

  const createdEntries = [];
  for (const entry of entriesData) {
    const created = await TimetableEntryModel.create({
      timetable: destinationTimetableId,
      owner: userId,
      courseCode: entry.courseCode,
      courseName: entry.courseName,
      lecturer: entry.lecturer,
      day: entry.day,
      startTime: entry.startTime,
      endTime: entry.endTime,
      location: entry.location,
      color: entry.color,
      description: entry.description,
    });
    createdEntries.push(created);
  }

  return JSON.parse(JSON.stringify(createdEntries));
}
