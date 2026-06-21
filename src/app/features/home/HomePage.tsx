import styles from "@/app/page.module.scss";

import { AboutSection } from "./components/AboutSection";
import { ContactFooter } from "./components/ContactFooter";
import { HeroSection } from "./components/HeroSection";
import { SiteNav } from "./components/SiteNav";
import { SkillsSection } from "./components/SkillsSection";
import { WorkSection } from "./components/WorkSection";

export function HomePage() {
  return (
    <main className={styles.page}>
      <SiteNav />
      <HeroSection />
      <SkillsSection />
      <WorkSection />
      <AboutSection />
      <ContactFooter />
    </main>
  );
}
