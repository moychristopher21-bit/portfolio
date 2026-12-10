import type { Metadata } from "next";
import Link from "next/link";
import { capstonePhases } from "@/lib/capstone";
import { pageMeta } from "@/lib/meta";
import { getProject } from "@/lib/projects";
import { basePath } from "@/lib/url";

const SLUG = "gotham-oracle-partner-health-console";

export const metadata: Metadata = pageMeta(
  "Capstone",
  "Every document from Christopher Moy's NYU capstone with Gotham Oracle, from proposal to final presentation.",
  "/capstone/",
);

export default function CapstonePage() {
  const project = getProject(SLUG);
  const total = capstonePhases.reduce((n, p) => n + p.docs.length, 0);

  return (
    <section className="section" aria-labelledby="capstone-title">
      <div className="container">
        <p className="eyebrow">{project?.org ?? "NYU capstone"}</p>
        <h1 id="capstone-title" className="section-title">
          {project?.title ?? "Partner Health Console"}: the full project, start to finish.
        </h1>
        <p className="capstone-intro">
          {project?.outcome} I owned it end to end, from the proposal through planning, research and
          status reporting to the final report and presentation. All {total} documents are below,
          in the order the work happened.
        </p>
        {project && (
          <p className="capstone-meta">
            {project.role} · {project.dates} ·{" "}
            <Link className="text-link" href={`/projects/${SLUG}`}>
              Read the case study
            </Link>
          </p>
        )}

        <ol className="phases">
          {capstonePhases.map((phase, i) => (
            <li key={phase.name} className="phase">
              <div className="phase-head">
                <span className="phase-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2>{phase.name}</h2>
                <p>{phase.blurb}</p>
              </div>
              <ul className="samples">
                {phase.docs.map((d) => (
                  <li key={d.file}>
                    <a
                      className="sample"
                      href={`${basePath}/work-samples/${d.file}`}
                      target="_blank"
                      rel="noopener"
                    >
                      <span className="sample-title">{d.title}</span>
                      <span className="sample-summary">{d.summary}</span>
                      <span className="sample-meta">
                        PDF · {d.detail}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
