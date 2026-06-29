import type { MetadataRoute } from "next";
import { programs } from "@/data/programs";

const siteUrl = "https://themuscle-gym.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/programs", "/about", "/gallery", "/contact"].map(
    (route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    }),
  );

  const programRoutes = programs.map((p) => ({
    url: `${siteUrl}/programs/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...programRoutes];
}
