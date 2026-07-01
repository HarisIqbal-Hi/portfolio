import Link from "next/link";

import styles from "@/app/page.module.scss";

import { RestartStoryButton } from "./RestartStoryButton";

type StoryTopBarProps = {
  canGoBack: boolean;
  onBack: () => void;
  onRestart: () => void;
  onSkipToContact: () => void;
};

export function StoryTopBar({ canGoBack, onBack, onRestart, onSkipToContact }: StoryTopBarProps) {
  return (
    <header className={styles.storyTopBar}>
      <Link href="/" aria-label="Back to main portfolio">← Portfolio</Link>
      <div>
        <button className={styles.storyGhostButton} type="button" onClick={onBack} disabled={!canGoBack}>
          Back
        </button>
        <button className={styles.storyGhostButton} type="button" onClick={onSkipToContact}>
          Skip to Contact
        </button>
        <RestartStoryButton onRestart={onRestart} />
      </div>
    </header>
  );
}
