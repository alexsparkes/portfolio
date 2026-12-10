import type { MetadataRoute } from "next";

import experience from "@/data/experience.json";
import projects from "@/data/projects.json";

export const dynamic = "force-static";

const baseUrl = "https://alexspark.es";

// No lastModified: the content is static JSON with no per-entry dates, and
// stamping every URL with the build time would be a misleading freshness signal.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/gallery"].map((path) => ({
    url: `${baseUrl}${path}`,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
  }));

  const companyRoutes = experience.map((company) => ({
    url: `${baseUrl}/work/company/${company.slug}`,
  }));

  return [...staticRoutes, ...projectRoutes, ...companyRoutes];
}
