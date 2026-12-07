"use client";

import { useState, type ReactNode } from "react";
import { TAGS, type Tag } from "@/lib/tags";

type Item = { slug: string; tags: Tag[]; card: ReactNode };

export default function ProjectGrid({ items }: { items: Item[] }) {
  const [tag, setTag] = useState<Tag | null>(null);
  const shown = tag ? items.filter((i) => i.tags.includes(tag)) : items;
  const options: (Tag | null)[] = [null, ...TAGS];

  return (
    <>
      <div className="filter" role="group" aria-label="Filter projects by tag">
        {options.map((t) => (
          <button
            key={t ?? "all"}
            type="button"
            className="filter-btn"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
          >
            {t ?? "All"}
          </button>
        ))}
      </div>
      <p className="filter-status" aria-live="polite">
        Showing {shown.length} of {items.length} projects{tag ? ` tagged ${tag}` : ""}.
      </p>
      <div className="grid">
        {shown.map((i) => (
          <div key={i.slug} className="grid-cell">
            {i.card}
          </div>
        ))}
      </div>
    </>
  );
}
