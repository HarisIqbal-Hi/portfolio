import Link from "next/link";

import styles from "@/app/page.module.scss";

import { RestartStoryButton } from "./RestartStoryButton";

type StoryControlsProps = {
  canGoBack: boolean;
  onBack: () => void;
  onRestart: () => void;
  onSkipToContact: () => void;
};

export function StoryControls({ canGoBack, onBack, onRestart, onSkipToContact }: StoryControlsProps) {
  return (
    <header className={styles.storyControls} role="banner">
      <Link href="/" className={styles.storyControlsHome} aria-label="Back to main portfolio">
        ← Portfolio
      </Link>
      <nav className={styles.storyControlsActions} aria-label="Story controls">
        <button
          className={styles.storyControlBtn}
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Go back to previous scene"
        >
          Back
        </button>
        <button
          className={styles.storyControlBtn}
          type="button"
          onClick={onSkipToContact}
          aria-label="Skip to contact scene"
        >
          Skip
        </button>
        <RestartStoryButton onRestart={onRestart} />
        <Link href="/" className={styles.storyControlBtn} aria-label="Exit story mode">
          Exit
        </Link>
      </nav>
    </header>
  );
}
