import { stats } from "@/lib/site";

export default function ImpactStrip() {
  return (
    <section className="impact" aria-labelledby="impact-title">
      <div className="container">
        <h2 id="impact-title" className="sr-only">
          Impact in numbers
        </h2>
        <ul className="impact-list">
          {stats.map((s) => (
            <li key={s.label} className="impact-item reveal">
              <span className="impact-value">{s.value}</span>
              <span className="impact-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
