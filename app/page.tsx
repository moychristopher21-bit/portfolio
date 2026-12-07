import Hero from "@/components/Hero";
import ImpactStrip from "@/components/ImpactStrip";
import About from "@/components/About";
import Credentials from "@/components/Credentials";
import FeaturedProjects from "@/components/FeaturedProjects";

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactStrip />
      <About />
      <Credentials />
      <FeaturedProjects />
    </>
  );
}
