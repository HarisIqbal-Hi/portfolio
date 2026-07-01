import styles from "@/app/page.module.scss";

type RestartStoryButtonProps = {
  onRestart: () => void;
};

export function RestartStoryButton({ onRestart }: RestartStoryButtonProps) {
  return (
    <button className={styles.storyControlBtn} type="button" onClick={onRestart}>
      Restart
    </button>
  );
}
