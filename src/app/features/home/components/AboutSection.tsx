import { experience } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

export function AboutSection() {
  return (
    <section id="experience" className={styles.experienceSection}>
      <div className={styles.experienceIntro}>
        <p className={styles.kicker}>SELECTED WORK</p>
        <h2>Products I helped ship.</h2>
        <p>
          Product systems I helped shape across onboarding, dashboards, APIs, data states, testing,
          and release quality.
        </p>
      </div>
      <div className={styles.selectedWorkGrid}>
        {experience.map((item) => (
          <article className={styles.selectedWorkCard} key={item.company}>
            <div className={styles.selectedWorkHeader}>
              <p className={styles.company}>{item.company}</p>
              <p className={styles.jobMeta}>{item.meta}</p>
            </div>
            <div className={styles.selectedWorkBody}>
              <h3>{item.productArea}</h3>
              <p>{item.story}</p>
            </div>
            <div className={styles.workChips} aria-label={`${item.company} technologies and domains`}>
              {item.chips.map((chip) => <span key={chip}>{chip}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
