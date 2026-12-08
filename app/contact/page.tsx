import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta("Contact", "Get in touch with Christopher Moy by email or LinkedIn, or download his CV.", "/contact/");

export default function ContactPage() {
  return (
    <section className="section" aria-labelledby="contact-title">
      <div className="container contact">
        <p className="eyebrow">Contact</p>
        <h1 id="contact-title" className="section-title">
          Let&rsquo;s talk.
        </h1>
        <p className="page-lede">
          I&rsquo;m looking for roles in product strategy, go-to-market, business analysis,
          technology consulting, or AI product. Email is the best way to reach me.
        </p>
        <a className="contact-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <div className="hero-actions contact-actions">
          <a className="btn btn-primary" href={site.cv} download>
            Download CV
          </a>
          <a className="btn btn-secondary" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="text-link" href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
