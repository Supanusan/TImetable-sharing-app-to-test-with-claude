"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import UserModel from "@/models/User";

async function getSessionUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    throw new Error("Unauthorized: Please sign in");
  }
  return session.user;
}

/** Validates that a string is a safe HTTPS image URL (not base64 or javascript:) */
function validateImageUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      !url.startsWith("data:") &&
      url.length < 2048
    );
  } catch {
    return false;
  }
}

export async function updateProfile(data: {
  name: string;
  university?: string;
  faculty?: string;
  department?: string;
  academicYear?: string;
}) {
  const user = await getSessionUser();
  await connectDB();

  const updated = await UserModel.findByIdAndUpdate(
    user.id,
    {
      $set: {
        name: data.name,
        university: data.university,
        faculty: data.faculty,
        department: data.department,
        academicYear: data.academicYear,
      },
    },
    { new: true }
  );

  // Update session info if needed by revalidating
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return JSON.parse(JSON.stringify(updated));
}

export async function updatePrivacySettings(data: {
  isPublicProfile: boolean;
}) {
  const user = await getSessionUser();
  await connectDB();

  const updated = await UserModel.findByIdAndUpdate(
    user.id,
    {
      $set: {
        isPublicProfile: data.isPublicProfile,
      },
    },
    { new: true }
  );

  revalidatePath("/settings");
  revalidatePath("/profile");
  return JSON.parse(JSON.stringify(updated));
}

/**
 * Updates the user's avatar image URL.
 * Only accepts valid HTTPS URLs (e.g. from Cloudinary).
 * Rejects base64 strings, data URIs, and javascript: URLs.
 */
export async function updateAvatar(imageUrl: string) {
  const user = await getSessionUser();

  if (!validateImageUrl(imageUrl)) {
    throw new Error(
      "Invalid image URL. Please provide a valid HTTPS URL from a CDN or image host."
    );
  }

  await connectDB();

  const updated = await UserModel.findByIdAndUpdate(
    user.id,
    {
      $set: {
        image: imageUrl,
      },
    },
    { new: true }
  );

  revalidatePath("/profile");
  revalidatePath("/settings");
  return JSON.parse(JSON.stringify(updated));
}

/**
 * Uploads a base64 image to Cloudinary and stores the resulting CDN URL.
 * This keeps MongoDB free of binary data and ensures images are served from a CDN.
 */
export async function uploadAvatarToCloudinary(base64DataUrl: string) {
  const user = await getSessionUser();

  if (!base64DataUrl.startsWith("data:image/")) {
    throw new Error("Invalid image data. Must be a valid image file.");
  }

  // Server-side Cloudinary upload
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
    );
  }

  // Use Cloudinary's upload API directly with fetch to avoid importing the full SDK in server actions
  const formData = new FormData();
  formData.append("file", base64DataUrl);
  formData.append("upload_preset", "unsigned_avatars"); // create this preset in Cloudinary dashboard
  formData.append("folder", "timetable-avatars");

  const uploadRes = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!uploadRes.ok) {
    const error = await uploadRes.json().catch(() => ({}));
    throw new Error(
      (error as { error?: { message?: string } }).error?.message ||
        "Failed to upload image to Cloudinary"
    );
  }

  const result = (await uploadRes.json()) as { secure_url: string };
  const secureUrl = result.secure_url;

  if (!validateImageUrl(secureUrl)) {
    throw new Error("Cloudinary returned an invalid URL");
  }

  await connectDB();

  const updated = await UserModel.findByIdAndUpdate(
    user.id,
    { $set: { image: secureUrl } },
    { new: true }
  );

  revalidatePath("/profile");
  revalidatePath("/settings");
  return JSON.parse(JSON.stringify(updated));
}
