'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { CHAPTER_INFO } from '@/lib/siteData';
import styles from '@/app/contact/contact.module.scss';

const TOPICS = [
  'Industrial Partnership / Sponsorship',
  'Industrial Visit Hosting',
  'Student Membership',
  'Industrial Bootcamp',
  'General Inquiry',
] as const;

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (field: keyof ContactFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactFormErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const subject = encodeURIComponent(`[IEEE IAS INSAT] ${form.topic} — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${form.topic}\n\n${form.message.trim()}`,
    );

    setSubmitted(true);
    window.location.href = `mailto:${CHAPTER_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={handleChange('name')}
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className={styles.error}>{errors.email}</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-topic">Subject</label>
        <select id="contact-topic" value={form.topic} onChange={handleChange('topic')}>
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={handleChange('message')}
          placeholder="Tell us about your partnership idea, industrial visit, or question..."
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className={styles.error}>{errors.message}</span>}
      </div>

      <button type="submit" className={styles.submitBtn}>
        <Send size={15} aria-hidden="true" />
        <span>Send via Email Client</span>
      </button>

      {submitted && (
        <p className={styles.confirmMsg} role="status">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>
            Your email client has been pre-filled for <strong>{CHAPTER_INFO.email}</strong>.
          </span>
        </p>
      )}
    </form>
  );
}
