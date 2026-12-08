import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <ul className="footer-links" aria-label="Elsewhere">
          <li>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={site.cv} download>
              CV (PDF)
            </a>
          </li>
        </ul>
      </div>
      <div className="container footer-base">
        <p>
          &copy; {new Date().getFullYear()} {site.name} &middot; {site.location}
        </p>
      </div>
    </footer>
  );
}
