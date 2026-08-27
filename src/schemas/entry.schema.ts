import { z } from "zod";

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;
const COLORS = ["indigo", "violet", "cyan", "teal", "amber", "rose", "emerald", "orange"] as const;

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

export const entrySchema = z.object({
  courseCode: z.string().min(1, "Course code is required").max(20, "Course code too long"),
  courseName: z.string().min(1, "Course name is required").max(150, "Course name too long"),
  lecturer: z.string().max(100).optional(),
  day: z.enum(DAYS),
  startTime: z
    .string()
    .regex(timeRegex, "Invalid time format (HH:MM)")
    .refine((t) => t !== "21:00", { message: "Start time cannot be 9 PM" }),
  endTime: z
    .string()
    .regex(timeRegex, "Invalid time format (HH:MM)"),
  location: z.string().max(100).optional(),
  color: z.enum(COLORS),
  description: z.string().max(300).optional(),
}).refine(
  (data) => {
    const [sh, sm] = data.startTime.split(":").map(Number);
    const [eh, em] = data.endTime.split(":").map(Number);
    return sh * 60 + sm < eh * 60 + em;
  },
  {
    message: "End time must be after start time",
    path: ["endTime"],
  }
);

export type EntryInput = z.infer<typeof entrySchema>;
