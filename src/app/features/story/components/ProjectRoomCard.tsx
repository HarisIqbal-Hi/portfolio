import type { ProjectRoom } from "@/app/types/story";
import styles from "@/app/page.module.scss";

type ProjectRoomCardProps = {
  room: ProjectRoom;
  isSelected: boolean;
  index: number;
  onSelect: (roomId: string) => void;
};

export function ProjectRoomCard({ room, isSelected, index, onSelect }: ProjectRoomCardProps) {
  return (
    <button
      className={`${styles.projectRoomCard} ${isSelected ? styles.selectedProjectRoom : ""}`}
      type="button"
      onClick={() => onSelect(room.id)}
      aria-pressed={isSelected}
    >
      {/* Number badge */}
      <span className={styles.cardNum}>
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Title */}
      <strong className={styles.cardTitle}>{room.title}</strong>

      {/* One-line subtitle / company */}
      <p className={styles.cardSubtitle}>{room.subtitle}</p>

      {/* Tag chips */}
      <div className={styles.cardTags}>
        {room.tags.slice(0, 4).map((tag) => (
          <span key={tag} className={styles.cardTag}>{tag}</span>
        ))}
      </div>

      {/* Arrow */}
      <span className={styles.cardArrow} aria-hidden="true">→</span>
    </button>
  );
}
