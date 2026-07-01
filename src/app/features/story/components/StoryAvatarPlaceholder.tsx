import styles from "@/app/page.module.scss";

export function StoryAvatarPlaceholder() {
  return (
    <div className={styles.storyAvatarPlaceholder} aria-hidden="true">
      {/* Outer breathing ring */}
      <div className={styles.avatarRingOuter} />
      {/* Main glass orb */}
      <div className={styles.avatarOrbInner}>
        {/* Inner shimmer sweep */}
        <div className={styles.avatarShimmer} />
        {/* The initial */}
        <span className={styles.avatarInitial}>Hi</span>
      </div>
      {/* Soft ground glow */}
      <div className={styles.avatarGroundGlow} />
    </div>
  );
}
