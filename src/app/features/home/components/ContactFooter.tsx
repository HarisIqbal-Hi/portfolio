import { profile } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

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
        <form
          className={styles.contactForm}
          action={`mailto:${profile.email}`}
          method="post"
          encType="text/plain"
        >
          <label>
            Name
            <input name="name" type="text" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Tell me about your project..." rows={5} required />
          </label>
          <button type="submit">
            <span className={styles.buttonLabel}>Send message <span aria-hidden="true">↗</span></span>
            <span className={styles.buttonLabelClone} aria-hidden="true">Send message <span>↗</span></span>
          </button>
        </form>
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
