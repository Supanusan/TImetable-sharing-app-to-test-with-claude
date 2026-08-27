import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { DayId } from "@/constants/days";
import type { ColorId } from "@/constants/colors";

export interface ITimetableEntry extends Document {
  timetable: mongoose.Types.ObjectId;
  owner: mongoose.Types.ObjectId;
  courseCode: string;
  courseName: string;
  lecturer?: string;
  day: DayId;
  startTime: string;
  endTime: string;
  location?: string;
  color: ColorId;
  description?: string;
  createdAt: Date;
}

const TimetableEntrySchema = new Schema<ITimetableEntry>(
  {
    timetable: {
      type: Schema.Types.ObjectId,
      ref: "Timetable",
      required: true,
      index: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    courseCode: { type: String, required: true, trim: true },
    courseName: { type: String, required: true, trim: true },
    lecturer: { type: String, trim: true },
    day: {
      type: String,
      required: true,
      enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
    },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    location: { type: String, trim: true },
    color: {
      type: String,
      required: true,
      default: "indigo",
      enum: ["indigo", "violet", "cyan", "teal", "amber", "rose", "emerald", "orange"],
    },
    description: { type: String, trim: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

TimetableEntrySchema.index({ timetable: 1, day: 1 });

const TimetableEntryModel: Model<ITimetableEntry> =
  mongoose.models.TimetableEntry ||
  mongoose.model<ITimetableEntry>("TimetableEntry", TimetableEntrySchema);

export default TimetableEntryModel;
