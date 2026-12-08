'use client';

import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from 'lucide-react';
import IndustrialButton from '@/components/ui/IndustrialButton';
import Eyebrow from '@/components/ui/Eyebrow';
import SignalTrace from '@/components/ui/SignalTrace';
import IconPlate from '@/components/ui/IconPlate';
import { CHAPTER_INFO } from '@/lib/siteData';
import styles from './ContactBand.module.scss';

interface ContactChannel {
  key: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}

interface SocialChannel {
  label: string;
  href: string;
  icon: LucideIcon;
}

const CHANNELS: ContactChannel[] = [
  { key: 'Email', value: CHAPTER_INFO.email, href: `mailto:${CHAPTER_INFO.email}`, icon: Mail },
  {
    key: 'Phone',
    value: CHAPTER_INFO.phone,
    href: `tel:${CHAPTER_INFO.phone.replace(/\s/g, '')}`,
    icon: Phone,
  },
  {
    key: 'Address',
    value: 'INSAT, Centre Urbain Nord, Tunis',
    href: 'https://maps.google.com/?q=INSAT+Centre+Urbain+Nord+Tunis',
    icon: MapPin,
    external: true,
  },
];

const SOCIALS: SocialChannel[] = [
  { label: 'Facebook', href: CHAPTER_INFO.socials.facebook, icon: Facebook },
  { label: 'LinkedIn', href: CHAPTER_INFO.socials.linkedin, icon: Linkedin },
  { label: 'Instagram', href: CHAPTER_INFO.socials.instagram, icon: Instagram },
];

export default function ContactBand() {
  return (
    <div className={styles.band}>
      <SignalTrace className={styles.wave} />

      <div className={styles.grid}>
        <div className={styles.copy}>
          <Eyebrow>Contact Us</Eyebrow>
          <h2 id="contact-heading" className={styles.title}>
            Have a factory floor, a challenge, <span>or a question?</span>
          </h2>
          <p className={styles.text}>
            Host an industrial visit, sponsor the Bootcamp, run a workshop with us, or simply
            join the chapter. Our executive board answers every message.
          </p>
          <div className={styles.actions}>
            <IndustrialButton href="/contact">Contact us</IndustrialButton>
            <IndustrialButton
              href={`mailto:${CHAPTER_INFO.email}`}
              variant="ghost"
              external
              icon={false}
            >
              Write an email
            </IndustrialButton>
          </div>
        </div>

        <div className={styles.panel}>
          <ul className={styles.channels}>
            {CHANNELS.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.key}>
                  <a
                    href={c.href}
                    className={styles.channel}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <IconPlate icon={Icon} size={60} iconSize={26} className={styles.channelIcon} />
                    <span className={styles.channelText}>
                      <span className={styles.channelKey}>{c.key}</span>
                      <span className={styles.channelValue}>{c.value}</span>
                    </span>
                    <ArrowUpRight size={18} className={styles.channelArrow} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className={styles.socials}>
            <span className={styles.socialsLabel}>Follow the chapter</span>
            <div className={styles.socialRow}>
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.social}
                    aria-label={`IEEE IAS INSAT on ${s.label}`}
                  >
                    <IconPlate icon={Icon} size={56} iconSize={24} className={styles.socialPlate} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
