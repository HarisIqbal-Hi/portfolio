import type { StoryProgressStep } from "@/app/types/story";
import styles from "@/app/page.module.scss";

type StoryProgressPathProps = {
  currentSceneId: string;
  steps: StoryProgressStep[];
};

export function StoryProgressPath({ currentSceneId, steps }: StoryProgressPathProps) {
  const currentIndex = Math.max(
    0,
    steps.findIndex((step) => step.sceneIds.includes(currentSceneId)),
  );
  const currentStep = steps[currentIndex] ?? steps[0];

  return (
    <nav className={styles.storyProgressPath} aria-label="Story progress">
      {/* Ghost chapter number — large muted background text */}
      <span className={styles.progressChapterNum} aria-hidden="true">
        {String(currentIndex + 1).padStart(2, "0")}
      </span>
      {/* Chapter label */}
      <div className={styles.progressMeta}>
        <span className={styles.progressStepCount}>
          {currentIndex + 1} / {steps.length}
        </span>
        <strong className={styles.progressLabel}>{currentStep.label}</strong>
      </div>
    </nav>
  );
}
