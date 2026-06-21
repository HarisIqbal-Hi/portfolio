import { profile } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

import { ContactForm } from "./ContactForm";

export function ContactFooter() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.contactPanel}>
        <div className={styles.contactCopy}>
          <p>Let&apos;s work together</p>
          <h2>
            Bringing your ideas <span>to life.</span>
            <br /><span>Let&apos;s build</span> something real.
          </h2>
          <span>Have a project in mind or just want to talk? Send me a note.</span>
        </div>
        <ContactForm email={profile.email} />
      </div>
      <div className={styles.footerMeta}>
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.location}</span>
        </div>
        <span>Designed and built with Next.js, TypeScript, and Sass.</span>
        <span>© 2026 Haris Iqbal</span>
      </div>
    </footer>
  );
}
