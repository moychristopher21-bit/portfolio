"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { timeline } from "@/lib/site";

/** Accessible tabs: arrow keys move between stops, the panel below shows details. */
export default function Timeline() {
  const [active, setActive] = useState(timeline.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const item = timeline[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = timeline.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (e.key in keys) {
      e.preventDefault();
      setActive(keys[e.key]);
      tabs.current[keys[e.key]]?.focus();
    }
  };

  return (
    <section className="section section-tint" aria-labelledby="timeline-title">
      <div className="container">
        <p className="eyebrow">Career</p>
        <h2 id="timeline-title" className="section-title">
          From consulting floor to product work.
        </h2>
        <div className="timeline" role="tablist" aria-label="Career timeline">
          {timeline.map((t, i) => (
            <button
              key={t.org}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === active ? 0 : -1}
              className="tl-button"
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
            >
              <span className="tl-dot" aria-hidden="true" />
              <span className="tl-dates">{t.dates}</span>
              <span className="tl-org">{t.org}</span>
              <span className="tl-role">{t.role}</span>
            </button>
          ))}
        </div>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="tl-panel"
          tabIndex={0}
        >
          <p className="tl-summary">{item.summary}</p>
          <ul>
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Link className="text-link" href={item.href}>
            Read the {item.org === "NYU SPS" ? "Loeb.nyc" : item.org} case study
            <span aria-hidden="true"> &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
