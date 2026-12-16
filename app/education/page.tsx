import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { education, leadership } from "@/lib/site";
import { basePath } from "@/lib/url";

export const metadata: Metadata = pageMeta("Education", "Christopher Moy's education (NYU MS Management and Analytics, Notre Dame BBA Business Analytics), study abroad, research and leadership.", "/education/");

export default function EducationPage() {
  return (
    <section className="section" aria-labelledby="edu-title">
      <div className="container">
        <p className="eyebrow">Education</p>
        <h1 id="edu-title" className="section-title">
          Education, research and leadership.
        </h1>
        <ul className="edu-list">
          {education.map((e) => (
            <li key={e.school} className="edu-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="edu-logo" src={`${basePath}/images/logos/${e.logo}`} alt="" width={56} height={56} loading="lazy" />
              <p className="edu-dates">{e.dates}</p>
              <h2 className="edu-school">{e.school}</h2>
              <p className="edu-degree">{e.degree}</p>
              <ul className="chips">
                {e.details.map((d) => (
                  <li key={d} className="chip">
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <h2 className="subhead">Research and leadership</h2>
        <ul className="lead-list">
          {leadership.map((l) => (
            <li key={l.org + l.role} className="lead-item">
              <span className="lead-role">
                {l.role}, {l.org}
              </span>
              <span className="lead-dates">{l.dates}</span>
              {l.note && <span className="lead-note">{l.note}</span>}
            </li>
          ))}
        </ul>
        <p className="edu-note">
          Certifications and badges are on the <Link href="/skills/">Skills page</Link>.
        </p>
      </div>
    </section>
  );
}
