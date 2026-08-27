import { connectDB } from "./src/lib/db";
import { auth } from "./src/lib/auth";
import UserModel from "./src/models/User";
import TimetableModel from "./src/models/Timetable";
import TimetableEntryModel from "./src/models/TimetableEntry";
import mongoose from "mongoose";

async function run() {
  await connectDB();
  console.log("Database connected.");

  // Delete existing John Doe user so sign up doesn't fail
  const oldUser = await UserModel.findOne({ email: "john.doe@example.com" });
  if (oldUser) {
    console.log("Deleting old John Doe user:", oldUser._id);
    await UserModel.deleteOne({ _id: oldUser._id });
  }

  // Register John Doe using Better Auth API to create proper credentials
  console.log("Registering John Doe via Better Auth...");
  const signupResult = await auth.api.signUpEmail({
    body: {
      email: "john.doe@example.com",
      password: "password123",
      name: "John Doe"
    }
  });

  console.log("Signup complete. Created user:", signupResult.user);

  // Update additional fields for John Doe
  const updatedUser = await UserModel.findOneAndUpdate(
    { email: "john.doe@example.com" },
    {
      $set: {
        university: "Stanford University",
        faculty: "School of Engineering",
        department: "Electrical Engineering",
        academicYear: "2026/2027",
        isPublicProfile: true
      }
    },
    { new: true }
  );

  console.log("Updated John Doe fields:", updatedUser);

  // Relink any timetables and entries previously created for John Doe
  const db = mongoose.connection.db!;
  const timetablesCol = db.collection("timetables");
  const entriesCol = db.collection("timetableentries");

  const timetableUpdate = await timetablesCol.updateMany(
    { name: "EE & Embedded Systems Year 2" },
    { $set: { owner: updatedUser!._id } }
  );
  console.log(`Updated owners for ${timetableUpdate.modifiedCount} timetables.`);

  // Find the timetable to update its entries
  const tt = await timetablesCol.findOne({ name: "EE & Embedded Systems Year 2" });
  if (tt) {
    const entryUpdate = await entriesCol.updateMany(
      { timetable: tt._id },
      { $set: { owner: updatedUser!._id } }
    );
    console.log(`Updated owners for ${entryUpdate.modifiedCount} timetable entries.`);
  }

  console.log("\nSUCCESS!");
  console.log("John Doe Credentials:");
  console.log("Email: john.doe@example.com");
  console.log("Password: password123");
  process.exit(0);
}

run();
