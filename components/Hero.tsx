import Link from "next/link";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <p className="eyebrow">{site.name} &middot; {site.location}</p>
        <h1 id="hero-title" className="hero-title">
          Turning complex business needs into <em>human-centric</em> technology solutions.
        </h1>
        <p className="hero-sub">
          Strategy and analytics professional. {site.subline}
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={site.cv} download>
            Download CV
          </a>
          <Link className="btn btn-secondary" href="/projects">
            View projects
          </Link>
          <a className="text-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn<span aria-hidden="true"> &#8599;</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
