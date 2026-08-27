import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ITimetable extends Document {
  shareId: string;
  owner: mongoose.Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
}

const TimetableSchema = new Schema<ITimetable>(
  {
    shareId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    university: { type: String, trim: true },
    faculty: { type: String, trim: true },
    department: { type: String, trim: true },
    academicYear: { type: String, trim: true },
    semester: { type: String, trim: true },
    batch: { type: String, trim: true },
    isPublic: { type: Boolean, default: false, index: true },
    description: { type: String, trim: true },
    viewCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

TimetableSchema.index({ owner: 1, isPublic: 1 });
TimetableSchema.index({ isPublic: 1, university: 1, faculty: 1, department: 1 });

const TimetableModel: Model<ITimetable> =
  mongoose.models.Timetable ||
  mongoose.model<ITimetable>("Timetable", TimetableSchema);

export default TimetableModel;
