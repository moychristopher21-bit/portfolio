import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import About from "@/components/About";

export const metadata: Metadata = pageMeta("About", "About Christopher Moy: what he does, the proof behind it, and the roles he's looking for next.", "/about/");

export default function AboutPage() {
  return <About />;
}
