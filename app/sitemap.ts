import { siteUrl } from "@/lib/url";
import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";

const base = siteUrl;

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/` },
    ...["about", "experience", "skills", "education", "projects", "capstone", "contact"].map((p) => ({ url: `${base}/${p}/` })),
    ...getProjects().map((p) => ({ url: `${base}/projects/${p.slug}/` })),
  ];
}
