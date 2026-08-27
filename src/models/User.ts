import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IUser extends Document {
  email: string;
  name: string;
  username?: string;
  image?: string;
  university?: string;
  faculty?: string;
  department?: string;
  academicYear?: string;
  isPublicProfile: boolean;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, required: true, trim: true },
    username: { type: String, unique: true, sparse: true, trim: true },
    image: { type: String },
    university: { type: String, trim: true },
    faculty: { type: String, trim: true },
    department: { type: String, trim: true },
    academicYear: { type: String, trim: true },
    isPublicProfile: { type: Boolean, default: true },
    emailVerified: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

const UserModel: Model<IUser> =
  mongoose.models.user || mongoose.model<IUser>("user", UserSchema, "user");

export default UserModel;
