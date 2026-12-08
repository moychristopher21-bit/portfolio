import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import Timeline from "@/components/Timeline";

export const metadata: Metadata = pageMeta("Experience", "Christopher Moy's career: EY technology consulting, an MS at NYU, and product and go-to-market work at Gotham Oracle.", "/experience/");

export default function ExperiencePage() {
  return <Timeline />;
}
