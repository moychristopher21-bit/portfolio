import Image from "next/image";
import Link from "next/link";
import headshot from "@/public/images/chris-moy.jpg";
import { about } from "@/lib/site";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about">
        <div className="about-photo reveal">
          <Image
            src={headshot}
            alt="Portrait of Christopher Moy"
            sizes="(min-width: 768px) 340px, 80vw"
            placeholder="blur"
          />
        </div>
        <div className="about-copy reveal">
          <p className="eyebrow">About me</p>
          <h2 id="about-title" className="section-title">
            I sit between the business and the build.
          </h2>
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <Link className="text-link" href="/experience">
            See my career and skills<span aria-hidden="true"> &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
