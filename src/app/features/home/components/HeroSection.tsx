import Image from "next/image";

import { ButtonLink } from "@/app/components/ui/ButtonLink";
import { profile, proofPoints } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

import { RotatingRole } from "./RotatingRole";

export function HeroSection() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={styles.heroStage}>
        <div className={styles.heroContent}>
          <div className={styles.heroIdentity}>
            <h1>
              <span className={styles.heroGreeting}>Hey, I&apos;m <strong>Haris.</strong></span>
              <span className={styles.heroRoleLine}><RotatingRole /></span>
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
            <ButtonLink href="/story" variant="secondary" className={styles.storyHeroButton}>
              <span aria-hidden="true">✦</span> Enter Story Mode
            </ButtonLink>
            <span className={styles.actionDivider} aria-hidden="true" />
            <div className={styles.heroSocials} aria-label="Social profiles">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>

        <div className={styles.heroVisual} aria-label="Portrait of Haris Iqbal">
          <span className={styles.heroVisualGrid} aria-hidden="true" />
          <span className={styles.heroVisualAccent} aria-hidden="true" />
          <div className={styles.heroPortrait}>
            <Image
              src="/hero-portrait.png"
              alt="Haris Iqbal"
              width={1475}
              height={1449}
              priority
              sizes="(max-width: 860px) 72vw, 32vw"
            />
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
