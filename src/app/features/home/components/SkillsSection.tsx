import { capabilities, skillGroups } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

export function SkillsSection() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.skillsIntro}>
        <h2>Building digital products</h2>
        <p>From clear interfaces to secure APIs, I build applications that hold up in the real world.</p>
      </div>
      <div className={styles.capabilityGrid}>
        {capabilities.map((capability) => (
          <article key={capability.title}>
            <div className={styles.capabilityTitle}>
              <span aria-hidden="true">{capability.icon}</span>
              <h3>{capability.title}</h3>
            </div>
            <p>{capability.description}</p>
            <ul>
              {capability.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <div className={styles.technicalStack}>
        <div className={styles.stackIntro}>
          <p>Core Web Engineering Stack</p>
          <span>The tools and engineering practices I use to take products from interface to production.</span>
        </div>
        <div className={styles.skillGroups}>
          {skillGroups.map((group) => (
            <div className={styles.skillGroup} key={group.label}>
              <h3>{group.label}</h3>
              <div>
                {group.items.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <a className={styles.smallCta} href="#work">
        <span className={styles.buttonLabel}>View my projects <span aria-hidden="true">↘</span></span>
        <span className={styles.buttonLabelClone} aria-hidden="true">View my projects <span>↘</span></span>
      </a>
    </section>
  );
}
