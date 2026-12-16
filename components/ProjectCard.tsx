import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import { basePath } from "@/lib/url";

export default function ProjectCard({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="card">
      <div className="card-thumb" data-tag={project.tags[0]} aria-hidden="true">
        {project.thumbnail ? (
          <Image src={project.thumbnail} alt="" fill sizes="(min-width: 1024px) 340px, 100vw" />
        ) : (
          <>
            {project.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="card-thumb-logo"
                src={`${basePath}/images/logos/${project.logo}`}
                alt=""
                width={64}
                height={64}
                loading="lazy"
              />
            )}
            <span className="card-thumb-org">
              {/* With a logo showing, "NYU coursework · Course" only needs the course name. */}
              {project.org.replace(/\s*\(.*\)$/, "").replace(project.logo ? /^.*·\s*/ : /^$/, "")}
            </span>
          </>
        )}
      </div>
      <div className="card-body">
        <p className="card-meta">
          {project.org} &middot; {project.dates}
        </p>
        <Heading className="card-title">
          <Link href={`/projects/${project.slug}`} className="card-link">
            {project.title}
          </Link>
        </Heading>
        <p className="card-outcome">{project.outcome}</p>
        <ul className="tags" aria-label="Tags">
          {project.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
