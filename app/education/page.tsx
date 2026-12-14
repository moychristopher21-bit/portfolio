import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { badges, education, leadership } from "@/lib/site";
import CredlyBadge from "@/components/CredlyBadge";

export const metadata: Metadata = pageMeta("Education", "Christopher Moy's education (NYU MS Management and Analytics, Notre Dame BBA Business Analytics), research, leadership and certifications.", "/education/");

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
        {badges.length > 0 && (
          <>
            <h2 className="subhead">Certifications and badges</h2>
            <ul className="badge-list">
              {badges.map((b) => (
                <li key={b.credlyId} className="badge-item">
                  <CredlyBadge badgeId={b.credlyId} label={b.label} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
