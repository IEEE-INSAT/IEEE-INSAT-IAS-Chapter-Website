'use client';

import Link from 'next/link';
import SignalTrace from '@/components/ui/SignalTrace';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { CHAPTER_INFO } from '@/lib/siteData';
import styles from './Footer.module.scss';

interface QuickLink {
  href: string;
  label: string;
}

const QUICK_LINKS: QuickLink[] = [
  { href: '/about', label: 'About Us' },
  { href: '/activities', label: 'Activities' },
  { href: '/visits', label: 'Industrial Visits' },
  { href: '/bootcamp', label: 'Bootcamp' },
  { href: '/contact', label: 'Contact Us' },
];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* Brand column */}
        <div className={styles.brandCol}>
          <div className={styles.logosRow}>
            <Link href="/" className={styles.logoLink} aria-label="IEEE INSAT Student Branch">
              <img
                src="/images/logos/insat-sb-v2.webp"
                alt="INSAT IEEE Student Branch"
                className={styles.insatLogo}
                width={140}
                height={39}
              />
            </Link>
            <span className={styles.logoDivider} aria-hidden="true" />
            <Link href="/" className={styles.logoLink} aria-label="IEEE IAS INSAT Home">
              <img
                src="/images/logos/ias-insat-white-v2.webp"
                alt="IEEE IAS INSAT"
                className={styles.iasLogo}
                width={126}
                height={100}
              />
            </Link>
          </div>

          <p className={styles.mission}>
            A community of engineering students at INSAT bridging academic
            research and real industrial practice through technical training,
            field visits, and engineering competitions.
          </p>

          <div className={styles.socialRow} aria-label="Social media links">
            <a
              href={CHAPTER_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="IEEE IAS INSAT on Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              href={CHAPTER_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="IEEE IAS INSAT on LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={CHAPTER_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label="IEEE IAS INSAT on Instagram"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <nav className={styles.navCol} aria-label="Footer navigation">
          <h2 className={styles.heading}>Quick Links</h2>
          <ul className={styles.linkList}>
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.navLink}>
                  <span className={styles.chevron} aria-hidden="true">›</span>
                  <span>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contacts */}
        <div className={styles.contactCol}>
          <h2 className={styles.heading}>Our Contacts</h2>
          <dl className={styles.contactList}>
            <div className={styles.contactRow}>
              <dt>Address</dt>
              <dd>{CHAPTER_INFO.address}</dd>
            </div>
            <div className={styles.contactRow}>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+21699993611" className={styles.contactValue}>
                  {CHAPTER_INFO.phone}
                </a>
              </dd>
            </div>
            <div className={styles.contactRow}>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${CHAPTER_INFO.email}`} className={styles.contactValue}>
                  {CHAPTER_INFO.email}
                </a>
              </dd>
            </div>
          </dl>

          <a
            href="https://insat.ieee.tn/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapLink}
          >
            <span>IEEE INSAT SB Website</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Subtle architectural bottom bar */}
      <div className="container">
        <SignalTrace tone="soft" at={0.78} amp={10} period={3.4} />
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {CHAPTER_INFO.mandate} IEEE IAS INSAT Student Branch Chapter. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className={styles.topBtn}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
