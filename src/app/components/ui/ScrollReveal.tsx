"use client";

import { useEffect, useRef, type ReactNode } from "react";

import styles from "@/app/page.module.scss";

type ScrollRevealProps = {
  children: ReactNode;
};

export function ScrollReveal({ children }: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    element.classList.add(styles.revealReady);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.add(styles.revealVisible);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add(styles.revealVisible);
        observer.unobserve(entry.target);
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return <div ref={containerRef} className={styles.revealSection}>{children}</div>;
}
