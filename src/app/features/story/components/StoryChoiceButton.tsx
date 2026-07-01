import type { StoryChoice } from "@/app/types/story";
import styles from "@/app/page.module.scss";

type StoryChoiceButtonProps = {
  choice: StoryChoice;
  index: number;
  onChoose: (choice: StoryChoice) => void;
};

export function StoryChoiceButton({ choice, index, onChoose }: StoryChoiceButtonProps) {
  const classes =
    choice.variant === "secondary"
      ? `${styles.storyChoiceButton} ${styles.storyChoiceSecondary}`
      : styles.storyChoiceButton;

  return (
    <button className={classes} type="button" onClick={() => onChoose(choice)}>
      <span>{index + 1}</span>
      {choice.label}
    </button>
  );
}
