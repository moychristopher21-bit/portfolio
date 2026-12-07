import { siteUrl } from "@/lib/url";
import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";

const base = siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/` },
    { url: `${base}/experience` },
    { url: `${base}/projects` },
    ...getProjects().map((p) => ({ url: `${base}/projects/${p.slug}` })),
  ];
}
