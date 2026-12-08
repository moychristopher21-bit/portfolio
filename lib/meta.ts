import type { Metadata } from "next";
import { site } from "./site";

const image = { url: "/og.png", width: 1200, height: 630, alt: `${site.name}: strategy and analytics professional` };

/** Page metadata with its own canonical URL and a full Open Graph card (Next replaces, not merges, openGraph). */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image.url] },
  };
}
