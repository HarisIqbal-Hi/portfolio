import { experience } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

export function AboutSection() {
  return (
    <section id="experience" className={styles.experienceSection}>
      <div className={styles.experienceIntro}>
        <p className={styles.kicker}>Experience</p>
        <h2>Built in teams where reliability matters.</h2>
        <p>
          I work across product UI, state, APIs, data, and delivery, especially where the workflow is
          complicated and the experience cannot afford to be.
        </p>
      </div>
      <div className={styles.timeline}>
        {experience.map((item) => (
          <article key={item.company}>
            <p className={styles.period}>{item.period}</p>
            <div>
              <p className={styles.company}>{item.company}</p>
              <p className={styles.jobMeta}>{item.role} · {item.location}</p>
              <p className={styles.jobSummary}>{item.summary}</p>
              <ul className={styles.jobBullets}>
                {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              <p className={styles.jobHighlight}>{item.highlight}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
