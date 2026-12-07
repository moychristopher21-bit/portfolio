"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { timeline } from "@/lib/site";

export default function Timeline() {
  const [active, setActive] = useState(timeline.length - 1);
  const baseId = useId();

  return (
    <section className="section section-tint" aria-labelledby="timeline-title">
      <div className="container">
        <p className="eyebrow">Career</p>
        <h2 id="timeline-title" className="section-title">
          From consulting floor to product work.
        </h2>
        <ol className="timeline">
          {timeline.map((item, i) => {
            const open = i === active;
            const panelId = `${baseId}-panel-${i}`;
            return (
              <li key={item.org} className={open ? "tl-item is-active" : "tl-item"}>
                <h3 className="tl-heading">
                  <button
                    type="button"
                    className="tl-button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setActive(i)}
                  >
                    <span className="tl-dot" aria-hidden="true" />
                    <span className="tl-dates">{item.dates}</span>
                    <span className="tl-org">{item.org}</span>
                    <span className="tl-role">{item.role}</span>
                  </button>
                </h3>
                <div id={panelId} className="tl-panel" hidden={!open}>
                  <p className="tl-summary">{item.summary}</p>
                  <ul>
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <Link className="text-link" href={item.href}>
                    Read the case study<span aria-hidden="true"> &rarr;</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
