import type { MetadataRoute } from "next";
import { getAllResources } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://atuljadav-portal.vercel.app";

  const staticRoutes = [
    "",
    "/about",
    "/resources",
    "/gseb",
    "/school-admin",
    "/gunotsav",
    "/teachers",
    "/circulars",
    "/students",
    "/calculators",
    "/downloads",
    "/videos",
    "/contact",
    "/bookmarks",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const resourceRoutes = getAllResources().map((item) => ({
    url: `${baseUrl}/resources/${item.slug}`,
    lastModified: item.updated ? new Date(item.updated) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...resourceRoutes];
}
