import Hero from "@/components/sections/Hero";
import OpenSourceSection from "@/components/sections/OpenSourceSection";
import WorksSection from "@/components/sections/WorksSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <OpenSourceSection />
      <WorksSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}

