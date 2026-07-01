"use client";

import type { FormEvent } from "react";

import styles from "@/app/page.module.scss";

type ContactFormProps = {
  email: string;
  messagePlaceholder?: string;
  subjectPrefix?: string;
};

export function ContactForm({
  email,
  messagePlaceholder = "Tell me about your project...",
  subjectPrefix = "Portfolio inquiry",
}: ContactFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`${subjectPrefix} from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit}>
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
        <textarea name="message" placeholder={messagePlaceholder} rows={5} required />
      </label>
      <button type="submit">
        <span className={styles.buttonLabel}>Send message <span aria-hidden="true">↗</span></span>
        <span className={styles.buttonLabelClone} aria-hidden="true">Send message <span>↗</span></span>
      </button>
    </form>
  );
}
