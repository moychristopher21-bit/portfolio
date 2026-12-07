import Link from "next/link";
import { getProjects } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  const featured = getProjects().filter((p) => p.featured).slice(0, 3);
  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="featured-title" className="section-title">
              Featured projects
            </h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects<span aria-hidden="true"> &rarr;</span>
          </Link>
        </div>
        <div className="grid">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
