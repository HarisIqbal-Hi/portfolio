import type { ReactNode } from "react";

import styles from "@/app/page.module.scss";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
};

export function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <div className={styles.sectionHeader}>
      <p className={styles.kicker}>{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

