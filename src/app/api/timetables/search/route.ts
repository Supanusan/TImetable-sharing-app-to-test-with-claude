import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";
import TimetableEntryModel from "@/models/TimetableEntry";

/** Escapes special regex characters to prevent ReDoS attacks */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Sanitize a string filter param: trim, limit length, escape regex */
function sanitizeFilter(value: string, maxLen = 100): RegExp | null {
  const trimmed = value.trim().slice(0, maxLen);
  if (!trimmed) return null;
  return new RegExp(escapeRegex(trimmed), "i");
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const university = searchParams.get("university") || "";
    const faculty = searchParams.get("faculty") || "";
    const department = searchParams.get("department") || "";
    const academicYear = searchParams.get("academicYear") || "";
    const semester = searchParams.get("semester") || "";
    const batch = searchParams.get("batch") || "";
    const q = searchParams.get("q") || "";

    // Cap page and limit to safe bounds
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "10", 10)));

    await connectDB();

    // Build query targeting only public timetables
    const query: Record<string, unknown> = { isPublic: true };

    const univRe = sanitizeFilter(university);
    const facultyRe = sanitizeFilter(faculty);
    const deptRe = sanitizeFilter(department);
    const yearRe = sanitizeFilter(academicYear);
    const semRe = sanitizeFilter(semester);
    const batchRe = sanitizeFilter(batch);

    if (univRe) query.university = { $regex: univRe };
    if (facultyRe) query.faculty = { $regex: facultyRe };
    if (deptRe) query.department = { $regex: deptRe };
    if (yearRe) query.academicYear = { $regex: yearRe };
    if (semRe) query.semester = { $regex: semRe };
    if (batchRe) query.batch = { $regex: batchRe };

    if (q) {
      const qRe = sanitizeFilter(q, 100);
      if (qRe) {
        query.$or = [
          { name: { $regex: qRe } },
          { description: { $regex: qRe } },
        ];
      }
    }

    const skip = (page - 1) * limit;

    // Fetch timetables with populated owners, and entry counts using a single aggregation
    const [timetables, total] = await Promise.all([
      TimetableModel.find(query)
        .populate("owner", "name image university")
        .sort({ updatedAt: -1 })
        .skip(skip)
        .limit(limit),
      TimetableModel.countDocuments(query),
    ]);

    // Resolve entry counts: fetch all in one query using $in
    const timetableIds = timetables.map((t) => t._id);
    const countAgg = await TimetableEntryModel.aggregate([
      { $match: { timetable: { $in: timetableIds } } },
      { $group: { _id: "$timetable", count: { $sum: 1 } } },
    ]);

    const countMap = new Map<string, number>(
      countAgg.map((r: { _id: any; count: number }) => [String(r._id), r.count])
    );

    const listWithCount = timetables.map((t) => ({
      ...t.toJSON(),
      entryCount: countMap.get(t._id.toString()) ?? 0,
    }));

    return NextResponse.json({
      data: listWithCount,
      total,
      page,
      limit,
      hasMore: skip + timetables.length < total,
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to search public timetables";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
