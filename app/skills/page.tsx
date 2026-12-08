import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import WhatIBring from "@/components/WhatIBring";

export const metadata: Metadata = pageMeta("Skills", "Christopher Moy's core skills and how he works: interview, requirements, prototype, rollout and adoption.", "/skills/");

export default function SkillsPage() {
  return <WhatIBring />;
}
