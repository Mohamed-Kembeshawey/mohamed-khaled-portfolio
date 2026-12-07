import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
