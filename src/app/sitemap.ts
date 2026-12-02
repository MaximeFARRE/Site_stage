import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";
import { routing } from "@/i18n/routing";

import { siteUrl as baseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutePaths = ["", "/about", "/projects", "/experiences", "/cv", "/contact"];

  const staticRoutes = routing.locales.flatMap((locale) =>
    staticRoutePaths.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
  );

  const projectRoutes = routing.locales.flatMap((locale) =>
    projects.map((project) => ({
      url: `${baseUrl}/${locale}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  return [...staticRoutes, ...projectRoutes];
}
