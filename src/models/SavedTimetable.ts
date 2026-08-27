import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ISavedTimetable extends Document {
  user: mongoose.Types.ObjectId;
  timetable: mongoose.Types.ObjectId;
  savedAt: Date;
}

const SavedTimetableSchema = new Schema<ISavedTimetable>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    timetable: {
      type: Schema.Types.ObjectId,
      ref: "Timetable",
      required: true,
    },
    savedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: false,
  }
);

// Prevent duplicate saves
SavedTimetableSchema.index({ user: 1, timetable: 1 }, { unique: true });
SavedTimetableSchema.index({ user: 1 });

const SavedTimetableModel: Model<ISavedTimetable> =
  mongoose.models.SavedTimetable ||
  mongoose.model<ISavedTimetable>("SavedTimetable", SavedTimetableSchema);

export default SavedTimetableModel;
