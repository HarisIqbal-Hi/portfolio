import { ButtonLink } from "@/app/components/ui/ButtonLink";
import { ContactForm } from "@/app/features/home/components/ContactForm";
import { profile } from "@/app/data/portfolio";
import styles from "@/app/page.module.scss";

export function ContactEnding() {
  return (
    <section className={styles.storyContactEnding} aria-label="Start the next chapter">
      <div className={styles.storyContactActions}>
        <ButtonLink href={`mailto:${profile.email}`} variant="secondary">Contact Me</ButtonLink>
        <ButtonLink href={profile.linkedin} target="_blank" rel="noreferrer" variant="secondary">View LinkedIn</ButtonLink>
        <ButtonLink href="/" variant="secondary">Back to Portfolio</ButtonLink>
      </div>
      <div className={styles.storyContactGrid}>
        <div>
          <p>Maybe the next chapter starts with a conversation.</p>
          <span>{profile.email}</span>
        </div>
        <ContactForm
          email={profile.email}
          messagePlaceholder="Hi Haris, I saw your Story Mode and would like to talk about..."
          subjectPrefix="Story Mode inquiry"
        />
      </div>
    </section>
  );
}
