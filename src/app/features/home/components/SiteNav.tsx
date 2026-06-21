import { navItems, profile } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

export function SiteNav() {
  return (
    <header className={styles.siteHeader}>
      <nav className={styles.nav} aria-label="Main navigation">
        <a className={styles.logo} href="#top" aria-label={`${profile.name}, back to top`}>
          <span aria-hidden="true">⌁</span>
          Haris.dev
        </a>
        <div className={styles.navLinks}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              <span className={styles.buttonLabel}>{item.label}</span>
              <span className={styles.buttonLabelClone} aria-hidden="true">{item.label}</span>
            </a>
          ))}
        </div>
        <a className={styles.headerMail} href={`mailto:${profile.email}`} aria-label="Email Haris">
          <span className={styles.buttonLabel}>@</span>
          <span className={styles.buttonLabelClone} aria-hidden="true">@</span>
        </a>
      </nav>
    </header>
  );
}
