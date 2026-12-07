import { credentials } from "@/lib/site";

export default function Credentials() {
  return (
    <section className="credentials" aria-labelledby="cred-title">
      <div className="container">
        <h2 id="cred-title" className="eyebrow cred-title">
          Experience and education
        </h2>
        <ul className="cred-list">
          {credentials.map((c) => (
            <li key={c.name} className="cred-item">
              <span className="cred-name">{c.name}</span>
              <span className="cred-detail">{c.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
