import type { ReactNode } from "react";
import styles from "@/app/page.module.scss";

type StoryLayoutProps = {
  children: ReactNode;
};

export function StoryLayout({ children }: StoryLayoutProps) {
  return (
    <main className={styles.storyPage} aria-label="Interactive career story">
      <div className={styles.storyBackdrop} aria-hidden="true" />
      {children}
    </main>
  );
}
