import type { MetadataRoute } from "next";
import { connectDB } from "@/lib/db";
import TimetableModel from "@/models/Timetable";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // Static routes
  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/explore`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
  ];

  try {
    await connectDB();
    // Get up to 100 most recently updated public timetables to index
    const publicTimetables = await TimetableModel.find({ isPublic: true })
      .select("shareId updatedAt")
      .sort({ updatedAt: -1 })
      .limit(100);

    const timetableRoutes = publicTimetables.map((t) => ({
      url: `${baseUrl}/timetable/${t.shareId}`,
      lastModified: t.updatedAt ? new Date(t.updatedAt) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

    return [...routes, ...timetableRoutes];
  } catch {
    return routes;
  }
}
