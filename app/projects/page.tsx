import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import ProjectGrid from "@/components/ProjectGrid";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies from Christopher Moy across go-to-market, product strategy, consulting, data and AI.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Projects</p>
          <h1 className="page-title">Work I&rsquo;ve led and shipped.</h1>
          <p className="page-lede">
            Case studies from consulting, graduate school, and go-to-market work. Each one covers
            the problem, how I approached it, and what came out of it.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }} aria-label="Project list">
        <div className="container">
          <ProjectGrid
            items={projects.map((p) => ({
              slug: p.slug,
              tags: p.tags,
              card: <ProjectCard project={p} headingLevel={2} />,
            }))}
          />
        </div>
      </section>
    </>
  );
}
