import fs from "node:fs";
import path from "node:path";

import { TAGS, type Tag } from "./tags";

export { TAGS, type Tag };

export type Section = { heading: string; body: string };

/** A downloadable work sample stored in public/work-samples/. */
export type Sample = { title: string; file: string; detail: string; download: string | null };

export type Project = {
  slug: string;
  title: string;
  org: string;
  role: string;
  dates: string;
  tags: Tag[];
  featured: boolean;
  thumbnail: string | null;
  /** Organization logo in public/images/logos/, shown on the card. */
  logo: string | null;
  outcome: string;
  figmaUrl: string | null;
  samples: Sample[];
  notebook: string | null;
  sections: Section[];
};

/** Strip a trailing "# comment" from a YAML-ish value. */
function clean(value: string): string {
  return value.replace(/\s+#.*$/, "").trim();
}

function parseMeta(yaml: string): Record<string, string> {
  const meta: Record<string, string> = {};
  for (const line of yaml.split("\n")) {
    const m = line.match(/^([a-z_]+):\s*(.*)$/);
    if (m) meta[m[1]] = clean(m[2]);
  }
  return meta;
}

/** "Title | file.pdf | detail | optional download name ; ..." -> Sample[] */
function parseSamples(value: string | undefined): Sample[] {
  if (!value) return [];
  return value
    .split(";")
    .map((entry) => entry.split("|").map((p) => p.trim()))
    .filter(([title, file]) => title && file && /^[a-z0-9-]+\.pdf$/.test(file))
    .map(([title, file, detail, download]) => ({ title, file, detail: detail ?? "", download: download || null }));
}

function parseProject(block: string): Project | null {
  const yamlMatch = block.match(/```yaml\n([\s\S]*?)```/);
  if (!yamlMatch) return null;
  const meta = parseMeta(yamlMatch[1]);
  if (!meta.slug || meta.slug === "url-slug") return null;

  const tags = (meta.tags ?? "")
    .replace(/[[\]]/g, "")
    .split(",")
    .map((t) => t.trim())
    .filter((t): t is Tag => (TAGS as readonly string[]).includes(t));

  const body = block.slice((yamlMatch.index ?? 0) + yamlMatch[0].length);
  const sections: Section[] = [];
  for (const part of body.split(/^### /m).slice(1)) {
    const nl = part.indexOf("\n");
    const heading = part.slice(0, nl).trim();
    const text = part
      .slice(nl + 1)
      .replace(/^---\s*$/m, "")
      .trim();
    if (text) sections.push({ heading, body: text });
  }

  const thumb = meta.thumbnail;
  const figma = meta.figma_url;
  return {
    slug: meta.slug,
    title: meta.title,
    org: meta.org,
    role: meta.role,
    dates: meta.dates,
    tags,
    featured: meta.featured === "true",
    thumbnail: thumb && thumb !== "none" ? thumb : null,
    logo: meta.logo && /^[a-z0-9-]+\.(png|svg|jpg)$/.test(meta.logo) ? meta.logo : null,
    outcome: meta.outcome,
    figmaUrl: figma && /^https:\/\/(www\.)?figma\.com\//.test(figma) ? figma : null,
    samples: parseSamples(meta.samples),
    notebook: meta.notebook && /^[a-z0-9-]+$/.test(meta.notebook) ? meta.notebook : null,
    sections,
  };
}

let cache: Project[] | null = null;

/** All projects from content/projects.md, in file order. */
export function getProjects(): Project[] {
  if (cache) return cache;
  const file = fs.readFileSync(path.join(process.cwd(), "content", "projects.md"), "utf8");
  cache = file
    .split(/^## /m)
    .slice(1)
    .map(parseProject)
    .filter((p): p is Project => p !== null);
  return cache;
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function getSection(project: Project, heading: string): string | undefined {
  return project.sections.find((s) => s.heading.toLowerCase() === heading.toLowerCase())?.body;
}
