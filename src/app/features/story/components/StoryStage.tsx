import type { ReactNode } from "react";

import styles from "@/app/page.module.scss";

type StoryStageProps = {
  children: ReactNode;
};

export function StoryStage({ children }: StoryStageProps) {
  return (
    <main className={styles.storyStage} aria-label="Interactive career story">
      {children}
    </main>
  );
}
