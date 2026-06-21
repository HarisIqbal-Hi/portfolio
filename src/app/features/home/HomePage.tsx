import styles from "@/app/page.module.scss";
import { ScrollReveal } from "@/app/components/ui/ScrollReveal";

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
      <ScrollReveal><SkillsSection /></ScrollReveal>
      <ScrollReveal><WorkSection /></ScrollReveal>
      <ScrollReveal><AboutSection /></ScrollReveal>
      <ScrollReveal><ContactFooter /></ScrollReveal>
    </main>
  );
}
