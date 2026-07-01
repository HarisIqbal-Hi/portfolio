import type { StoryBackgroundVariant } from "@/app/types/story";
import styles from "@/app/page.module.scss";

type SceneBackgroundProps = {
  variant?: StoryBackgroundVariant;
};

const variantClass: Record<StoryBackgroundVariant, string> = {
  gate: styles.sceneBgGate,
  curiosity: styles.sceneBgCuriosity,
  foundation: styles.sceneBgFoundation,
  products: styles.sceneBgProducts,
  projects: styles.sceneBgProjects,
  "working-style": styles.sceneBgWorkingStyle,
  contact: styles.sceneBgContact,
};

export function SceneBackground({ variant = "gate" }: SceneBackgroundProps) {
  const cls = variantClass[variant] ?? styles.sceneBgGate;

  return (
    <div className={`${styles.sceneBackground} ${cls}`} aria-hidden="true">
      <div className={styles.sceneBackdropNoise} />
      <div className={styles.sceneVignette} />
    </div>
  );
}
