import type { Metadata } from "next";
import Timeline from "@/components/Timeline";
import WhatIBring from "@/components/WhatIBring";
import Credentials from "@/components/Credentials";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Christopher Moy's career from EY technology consulting to NYU and Gotham Oracle, plus core skills and how he works.",
  alternates: { canonical: "/experience" },
  openGraph: { url: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Experience</p>
          <h1 className="page-title">Career and skills.</h1>
          <p className="page-lede">
            Nearly three years of global SAP finance work at EY, an MS in Management and Analytics
            at NYU, and product and go-to-market work at Gotham Oracle.
          </p>
        </div>
      </section>
      <Timeline />
      <WhatIBring />
      <Credentials />
    </>
  );
}
