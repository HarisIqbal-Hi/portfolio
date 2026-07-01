import type { WorkingStyle } from "@/app/types/story";
import styles from "@/app/page.module.scss";

type WorkingStyleCardProps = {
  style: WorkingStyle;
};

export function WorkingStyleCard({ style }: WorkingStyleCardProps) {
  return (
    <article className={styles.workingStyleCard}>
      <span aria-hidden="true">◆</span>
      <h3>{style.title}</h3>
      <p>{style.description}</p>
    </article>
  );
}
