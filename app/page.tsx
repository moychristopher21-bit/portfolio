import Hero from "@/components/Hero";
import ImpactStrip from "@/components/ImpactStrip";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import WhatIBring from "@/components/WhatIBring";
import Credentials from "@/components/Credentials";
import FeaturedProjects from "@/components/FeaturedProjects";

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactStrip />
      <About />
      <Timeline />
      <WhatIBring />
      <Credentials />
      <FeaturedProjects />
    </>
  );
}
