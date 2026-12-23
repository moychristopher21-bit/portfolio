import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { basePath } from "@/lib/url";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import Notebook from "@/components/Notebook";
import { getNotebook } from "@/lib/notebook";
import { getProject, getProjects, getSection } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMeta(project.title, project.outcome, `/projects/${slug}/`);
}

// Problem -> Process -> Outcome, then tools and next steps. Missing sections are hidden.
const STORY = [
  { heading: "Problem", label: "Problem" },
  { heading: "Process", label: "Process" },
  { heading: "Result", label: "Outcome" },
  { heading: "Tools", label: "Tools used" },
  { heading: "What I'd do next", label: "What I’d do next" },
];

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const index = all.findIndex((p) => p.slug === slug);
  const next = all[(index + 1) % all.length];
  const role = getSection(project, "My role") ?? project.role;

  return (
    <article>
      <header className="case-head">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/projects">
              <span aria-hidden="true">&larr; </span>All projects
            </Link>
          </p>
          <p className="eyebrow">{project.org}</p>
          <h1 className="case-title">{project.title}</h1>
          <p className="case-outcome">{getSection(project, "Outcome") ?? project.outcome}</p>
          <dl className="case-facts">
            <div>
              <dt>My role</dt>
              <dd>{role}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>{project.dates}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{project.tags.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="case-body">
        <div className="container">
          {project.figmaUrl && (
            <div className="figma">
              <iframe
                title={`Figma prototype for ${project.title}`}
                src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(project.figmaUrl)}`}
                loading="lazy"
                allowFullScreen
              />
            </div>
          )}

          {STORY.map(({ heading, label }) => {
            const body = getSection(project, heading);
            if (!body) return null;
            return (
              <section key={heading} className="case-section">
                <h2>{label}</h2>
                <Markdown source={body} />
              </section>
            );
          })}

          {project.notebook && (
            <section className="case-section case-section-wide">
              <h2>Python notebook</h2>
              <Notebook name={project.notebook} cells={getNotebook(project.notebook)} />
            </section>
          )}

          {project.samples.length > 0 && (
            <section className="case-section">
              <h2>Work samples</h2>
              <ul className="samples">
                {project.samples.map((s) => (
                  <li key={s.file}>
                    <a
                      className="sample"
                      href={`${basePath}/work-samples/${s.file}`}
                      target="_blank"
                      rel="noopener"
                      download={s.download ?? undefined}
                    >
                      <span className="sample-title">{s.title}</span>
                      <span className="sample-meta">
                        {s.file.endsWith(".ipynb") ? "Jupyter notebook" : "PDF"}
                        {s.detail ? ` · ${s.detail}` : ""}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {project.slug === "gotham-oracle-partner-health-console" && (
                <p className="samples-more">
                  <Link className="text-link" href="/capstone">
                    See all 10 project documents, from proposal to final deck
                    <span aria-hidden="true"> &rarr;</span>
                  </Link>
                </p>
              )}
            </section>
          )}

          <nav className="case-nav" aria-label="More projects">
            <Link className="text-link" href="/projects">
              <span aria-hidden="true">&larr; </span>All projects
            </Link>
            <Link className="text-link" href={`/projects/${next.slug}`}>
              Next: {next.title}
              <span aria-hidden="true"> &rarr;</span>
            </Link>
          </nav>
        </div>
      </div>
    </article>
  );
}
