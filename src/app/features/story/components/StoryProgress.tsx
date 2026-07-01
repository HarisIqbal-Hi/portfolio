import type { StoryProgressStep } from "@/app/types/story";
import styles from "@/app/page.module.scss";

type StoryProgressProps = {
  currentSceneId: string;
  steps: StoryProgressStep[];
};

export function StoryProgress({ currentSceneId, steps }: StoryProgressProps) {
  const currentIndex = Math.max(
    0,
    steps.findIndex((step) => step.sceneIds.includes(currentSceneId)),
  );
  const currentStep = steps[currentIndex] ?? steps[0];
  const progress = steps.length > 1 ? (currentIndex / (steps.length - 1)) * 100 : 0;

  return (
    <nav className={styles.storyProgress} aria-label="Story progress">
      <div className={styles.storyProgressCompact}>
        <span>Chapter {currentIndex + 1} / {steps.length}</span>
        <strong>{currentStep.label}</strong>
      </div>
      <ol>
        {steps.map((step, index) => {
          const isActive = index === currentIndex;
          const isComplete = index < currentIndex;

          return (
            <li
              key={step.id}
              className={`${isActive ? styles.activeStoryStep : ""} ${isComplete ? styles.completeStoryStep : ""}`}
              aria-current={isActive ? "step" : undefined}
            >
              <span />
              {step.label}
            </li>
          );
        })}
      </ol>
      <div className={styles.storyProgressTrack} aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
    </nav>
  );
}
