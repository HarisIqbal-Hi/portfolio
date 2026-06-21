import { ButtonLink } from "@/app/components/ui/ButtonLink";
import { profile, proofPoints } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

import { RotatingRole } from "./RotatingRole";

export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={styles.heroContent}>
        <div className={styles.heroIdentity}>
          <h1>
            Hey, I&apos;m <strong>Haris.</strong>
            <br />A <RotatingRole />
          </h1>
        </div>
        <p className={styles.intro}>{profile.summary}</p>
        <div className={styles.heroActions}>
          <ButtonLink href={`mailto:${profile.email}`}>
            <span aria-hidden="true">@</span> Contact me
          </ButtonLink>
          <ButtonLink href="#work" variant="secondary">
            <span aria-hidden="true">▦</span> View projects
          </ButtonLink>
          <span className={styles.actionDivider} aria-hidden="true" />
          <div className={styles.heroSocials} aria-label="Social profiles">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <dl className={styles.proofGrid} aria-label="Career highlights">
        {proofPoints.map((point) => (
          <div key={point.label}>
            <dt>{point.metric}</dt>
            <dd>{point.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
