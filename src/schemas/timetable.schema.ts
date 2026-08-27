import { z } from "zod";

export const createTimetableSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  university: z.string().max(150).optional(),
  faculty: z.string().max(150).optional(),
  department: z.string().max(150).optional(),
  academicYear: z.string().max(20).optional(),
  semester: z.string().max(50).optional(),
  batch: z.string().max(50).optional(),
  description: z.string().max(500).optional(),
  isPublic: z.boolean().optional().default(false),
});

export const updateTimetableSchema = createTimetableSchema.partial();

export type CreateTimetableInput = z.infer<typeof createTimetableSchema>;
export type UpdateTimetableInput = z.infer<typeof updateTimetableSchema>;
