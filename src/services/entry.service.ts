import { connectDB } from "@/lib/db";
import TimetableEntryModel from "@/models/TimetableEntry";
import TimetableModel from "@/models/Timetable";
import { checkTimeOverlap } from "@/lib/utils";
import type { EntryInput } from "@/schemas/entry.schema";

export async function getTimetableEntries(timetableId: string) {
  await connectDB();
  const entries = await TimetableEntryModel.find({ timetable: timetableId }).sort({ startTime: 1 });
  return JSON.parse(JSON.stringify(entries));
}

export async function checkConflict(
  timetableId: string,
  entryData: { day: string; startTime: string; endTime: string },
  excludeEntryId?: string
) {
  await connectDB();
  
  // Find all existing entries for this timetable on the same day
  const query: any = {
    timetable: timetableId,
    day: entryData.day,
  };

  if (excludeEntryId) {
    query._id = { $ne: excludeEntryId };
  }

  const existingEntries = await TimetableEntryModel.find(query);

  // Check for any overlap
  const conflicts = existingEntries.filter((existing) =>
    checkTimeOverlap(
      existing.startTime,
      existing.endTime,
      entryData.startTime,
      entryData.endTime
    )
  );

  return JSON.parse(JSON.stringify(conflicts));
}

export async function addTimetableEntry(
  ownerId: string,
  timetableId: string,
  data: EntryInput,
  ignoreConflict = false
) {
  await connectDB();

  // Validate ownership of the timetable
  const timetable = await TimetableModel.findById(timetableId);
  if (!timetable) throw new Error("Timetable not found");
  if (timetable.owner.toString() !== ownerId) {
    throw new Error("Unauthorized to add entries to this timetable");
  }

  // Check for conflict
  if (!ignoreConflict) {
    const conflicts = await checkConflict(timetableId, data);
    if (conflicts.length > 0) {
      throw new Error("Conflict detected: Class overlaps with an existing class.");
    }
  }

  const newEntry = await TimetableEntryModel.create({
    ...data,
    timetable: timetableId,
    owner: ownerId,
  });

  return JSON.parse(JSON.stringify(newEntry));
}

export async function updateTimetableEntry(
  ownerId: string,
  entryId: string,
  data: EntryInput,
  ignoreConflict = false
) {
  await connectDB();

  const entry = await TimetableEntryModel.findById(entryId);
  if (!entry) throw new Error("Entry not found");
  if (entry.owner.toString() !== ownerId) {
    throw new Error("Unauthorized to edit this class");
  }

  // Check for conflict
  if (!ignoreConflict) {
    const conflicts = await checkConflict(entry.timetable.toString(), data, entryId);
    if (conflicts.length > 0) {
      throw new Error("Conflict detected: Class overlaps with an existing class.");
    }
  }

  const updatedEntry = await TimetableEntryModel.findByIdAndUpdate(
    entryId,
    { $set: data },
    { new: true }
  );

  return JSON.parse(JSON.stringify(updatedEntry));
}

export async function deleteTimetableEntry(ownerId: string, entryId: string) {
  await connectDB();

  const entry = await TimetableEntryModel.findById(entryId);
  if (!entry) throw new Error("Entry not found");
  if (entry.owner.toString() !== ownerId) {
    throw new Error("Unauthorized to delete this class");
  }

  await TimetableEntryModel.deleteOne({ _id: entryId });
  return { success: true };
}

export async function duplicateTimetableEntry(
  ownerId: string,
  entryId: string,
  targetDay?: string
) {
  await connectDB();

  const entry = await TimetableEntryModel.findById(entryId);
  if (!entry) throw new Error("Entry not found");
  if (entry.owner.toString() !== ownerId) {
    throw new Error("Unauthorized to duplicate this class");
  }

  const dayToUse = targetDay || entry.day;

  // Check for conflicts on target day
  const conflicts = await checkConflict(
    entry.timetable.toString(),
    {
      day: dayToUse,
      startTime: entry.startTime,
      endTime: entry.endTime,
    }
  );

  if (conflicts.length > 0) {
    throw new Error(`Conflict detected: Cannot duplicate. Class overlaps on ${dayToUse}.`);
  }

  const duplicated = await TimetableEntryModel.create({
    timetable: entry.timetable,
    owner: ownerId,
    courseCode: entry.courseCode,
    courseName: entry.courseName,
    lecturer: entry.lecturer,
    day: dayToUse as any,
    startTime: entry.startTime,
    endTime: entry.endTime,
    location: entry.location,
    color: entry.color,
    description: entry.description,
  });

  return JSON.parse(JSON.stringify(duplicated));
}
