import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroToAboutTransition } from "@/components/sections/HeroToAboutTransition";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PlaygroundSection } from "@/components/sections/PlaygroundSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function Home() {
  return (
    <>
      <main className="homepage" id="main-content" tabIndex={-1}>
        <HeroSection />
        <HeroToAboutTransition />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <PlaygroundSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
