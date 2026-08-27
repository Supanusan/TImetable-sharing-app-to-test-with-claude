import type { DayId } from "@/constants/days";
import type { ColorId } from "@/constants/colors";

export interface TimetableEntry {
  _id: string;
  timetableId: string;
  ownerId: string;
  courseCode: string;
  courseName: string;
  lecturer?: string;
  day: DayId;
  startTime: string;
  endTime: string;
  location?: string;
  color: ColorId;
  description?: string;
  createdAt: string;
}

export interface Timetable {
  _id: string;
  shareId: string;
  ownerId: string;
  ownerName?: string;
  ownerAvatar?: string;
  name: string;
  university?: string;
  faculty?: string;
  department?: string;
  academicYear?: string;
  semester?: string;
  batch?: string;
  isPublic: boolean;
  description?: string;
  viewCount: number;
  entryCount?: number;
  entries?: TimetableEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface SavedTimetable {
  _id: string;
  userId: string;
  timetableId: string;
  timetable: Timetable;
  savedAt: string;
}

export interface ConflictEntry {
  existing: TimetableEntry;
  incoming: Omit<TimetableEntry, "_id" | "timetableId" | "ownerId" | "createdAt">;
}

export type TimetableVisibility = "public" | "private";

export interface TimetableFilters {
  university?: string;
  faculty?: string;
  department?: string;
  academicYear?: string;
  semester?: string;
  batch?: string;
  q?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
