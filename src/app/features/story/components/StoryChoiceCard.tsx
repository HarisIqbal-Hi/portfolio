import type { StoryChoice } from "@/app/types/story";
import styles from "@/app/page.module.scss";

type StoryChoiceCardProps = {
  choice: StoryChoice;
  index: number;
  onChoose: (choice: StoryChoice) => void;
};

export function StoryChoiceCard({ choice, index, onChoose }: StoryChoiceCardProps) {
  const isPrimary = choice.variant !== "secondary";

  return (
    <button
      className={`${styles.storyChoiceCard} ${isPrimary ? styles.storyChoiceCardPrimary : styles.storyChoiceCardSecondary}`}
      type="button"
      onClick={() => onChoose(choice)}
      aria-label={`Option ${index + 1}: ${choice.label}${choice.description ? `. ${choice.description}` : ""}`}
    >
      <span className={styles.choiceCardIndex} aria-hidden="true">
        {index + 1}
      </span>
      <span className={styles.choiceCardBody}>
        <strong className={styles.choiceCardLabel}>{choice.label}</strong>
        {choice.description && (
          <span className={styles.choiceCardDescription}>{choice.description}</span>
        )}
      </span>
      <span className={styles.choiceCardArrow} aria-hidden="true">→</span>
    </button>
  );
}
