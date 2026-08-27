import { checkTimeOverlap } from "../lib/utils";
import { entrySchema } from "../schemas/entry.schema";
import { loginSchema } from "../schemas/auth.schema";

function runTests() {
  console.log("🚀 Starting Timetable Sharing Verification Tests...");
  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, message: string) {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Conflict Detection (checkTimeOverlap) Tests
  console.log("\n--- Testing Conflict Detection Utility ---");
  assert(
    checkTimeOverlap("09:00", "10:30", "10:00", "11:30") === true,
    "Should detect overlapping classes (partial overlap)"
  );
  assert(
    checkTimeOverlap("09:00", "10:00", "10:00", "11:00") === false,
    "Should not detect overlap when class starts exactly when previous class ends"
  );
  assert(
    checkTimeOverlap("14:00", "15:00", "13:00", "16:00") === true,
    "Should detect overlapping classes (nested session)"
  );
  assert(
    checkTimeOverlap("12:00", "13:00", "14:00", "15:00") === false,
    "Should not detect overlap on completely separate periods"
  );

  // 2. Entry Schema Validation Tests
  console.log("\n--- Testing Entry Zod Schema ---");
  const validEntry = {
    courseCode: "ICT2109",
    courseName: "Database Systems",
    lecturer: "Dr. John",
    day: "monday",
    startTime: "09:00",
    endTime: "10:30",
    location: "Lab 02",
    color: "indigo",
    description: "Prepare chapters 1-4",
  };

  const parsedValid = entrySchema.safeParse(validEntry);
  assert(parsedValid.success === true, "Should validate a correct class entry");

  const invalidTimeEntry = {
    ...validEntry,
    startTime: "11:30",
    endTime: "10:00", // end time before start time
  };

  const parsedInvalidTime = entrySchema.safeParse(invalidTimeEntry);
  assert(
    parsedInvalidTime.success === false,
    "Should fail validation when end time is before start time"
  );

  const missingNameEntry = {
    ...validEntry,
    courseName: "", // missing required field
  };

  const parsedMissingName = entrySchema.safeParse(missingNameEntry);
  assert(
    parsedMissingName.success === false,
    "Should fail validation when courseName is blank"
  );

  // 3. Auth Schema Validation Tests
  console.log("\n--- Testing Authentication Zod Schema ---");
  const validLogin = {
    email: "student@university.edu",
    password: "Password123",
  };
  assert(
    loginSchema.safeParse(validLogin).success === true,
    "Should validate correct login credentials"
  );

  const invalidEmailLogin = {
    email: "not-an-email",
    password: "Password123",
  };
  assert(
    loginSchema.safeParse(invalidEmailLogin).success === false,
    "Should fail validation on invalid email addresses"
  );

  console.log(`\n========================================`);
  console.log(`📊 Test Summary: ${passed} Passed, ${failed} Failed`);
  console.log(`========================================`);

  if (failed > 0) {
    process.exit(1);
  }
}

// Check if run directly
if (require.main === module) {
  runTests();
}
