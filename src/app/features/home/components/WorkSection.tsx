import { TagList } from "@/app/components/ui/TagList";
import { projects } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

export function WorkSection() {
  return (
    <section id="work" className={styles.section}>
      <div className={styles.sectionIntro}>
        <p className={`${styles.kicker} ${styles.workKicker}`}>Selected work · 2025—2026</p>
        <h2>Complex products, made understandable.</h2>
      </div>
      <div className={styles.projectGrid}>
        {projects.map((project) => (
          <article className={styles.projectCard} key={project.title}>
            <div className={styles.projectTopline}>
              <span>{project.number}</span>
              <span>{project.type}</span>
            </div>
            <div className={styles.projectBody}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <TagList items={project.stack} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
