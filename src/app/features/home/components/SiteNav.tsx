"use client";

import { useEffect, useState } from "react";

import { navItems, profile } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

export function SiteNav() {
  const [activeHref, setActiveHref] = useState(navItems[0]?.href ?? "#top");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) {
      return;
    }

    const updateActiveSection = () => {
      const documentHeight = document.documentElement.scrollHeight;
      const isNearBottom = window.scrollY + window.innerHeight >= documentHeight - 2;

      if (isNearBottom) {
        setActiveHref(`#${sections[sections.length - 1].id}`);
        return;
      }

      const activationLine = window.innerHeight * 0.32;
      const currentSection =
        sections.find((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= activationLine && rect.bottom > activationLine;
        }) ??
        [...sections].reverse().find((section) => section.getBoundingClientRect().top <= activationLine) ??
        sections[0];

      setActiveHref(`#${currentSection.id}`);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className={styles.siteHeader}>
      <nav className={styles.nav} aria-label="Main navigation">
        <a className={styles.logo} href="#top" aria-label={`${profile.name}, back to top`}>
          <span aria-hidden="true">⌁</span>
          Haris.dev
        </a>
        <div className={styles.navLinks}>
          {navItems.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <a
                key={item.href}
                className={isActive ? styles.activeNavLink : undefined}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
              >
                <span className={styles.buttonLabel}>{item.label}</span>
                <span className={styles.buttonLabelClone} aria-hidden="true">{item.label}</span>
              </a>
            );
          })}
        </div>
        <a className={styles.headerMail} href={`mailto:${profile.email}`} aria-label="Email Haris">
          <span className={styles.buttonLabel}>@</span>
          <span className={styles.buttonLabelClone} aria-hidden="true">@</span>
        </a>
      </nav>
    </header>
  );
}
