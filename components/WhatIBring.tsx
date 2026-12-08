import { howIWork, skills } from "@/lib/site";

export default function WhatIBring() {
  return (
    <section className="section" aria-labelledby="bring-title">
      <div className="container bring">
        <div className="reveal">
          <p className="eyebrow">What I bring</p>
          <h1 id="bring-title" className="section-title">
            The skills teams lean on me for.
          </h1>
          <ul className="chips" aria-label="Core skills">
            {skills.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <h3 className="subhead">How I work</h3>
          <ol className="steps">
            {howIWork.map((s, i) => (
              <li key={s.step} className="step">
                <span className="step-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="step-name">{s.step}</span>
                <span className="step-text">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
