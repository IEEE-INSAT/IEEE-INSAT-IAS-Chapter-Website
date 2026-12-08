'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';
import { CHAPTER_INFO, OFFICER_BIOS, OFFICER_LINKS } from '@/lib/siteData';
import { resolveImageUrl } from '@/lib/media';
import type { Officer } from '@/types/site';
import CircularCarousel, { type CarouselItem } from './CircularCarousel';
import styles from './OfficersOrbit.module.scss';

const slug = (text = ''): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

function OfficerLinks({ officer }: { officer: Officer }) {
  const own = OFFICER_LINKS[officer.id] || OFFICER_LINKS[slug(officer.name)] || {
    linkedin: '',
    email: '',
  };
  const linkedin = own.linkedin || CHAPTER_INFO.socials.linkedin;
  const email = own.email
    ? `mailto:${own.email}`
    : `mailto:${CHAPTER_INFO.email}?subject=${encodeURIComponent(`To ${officer.name} (${officer.role})`)}`;
  return (
    <div className={styles.links}>
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.linkBtn}
        aria-label={`${officer.name} on LinkedIn`}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <Linkedin size={19} strokeWidth={1.8} aria-hidden="true" />
      </a>
      <a
        href={email}
        className={styles.linkBtn}
        aria-label={`Email ${officer.name}`}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <Mail size={19} strokeWidth={1.8} aria-hidden="true" />
      </a>
    </div>
  );
}

export interface OfficersOrbitProps {
  officers?: Officer[];
  fadeColor?: string;
}

/**
 * Executive board as a 3D orbit (React Bits CircularCarousel) with a description
 * panel for the officer currently at the front.
 */
export default function OfficersOrbit({
  officers = [],
  fadeColor = '#163b27',
}: OfficersOrbitProps) {
  const [active, setActive] = useState(0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const items = useMemo<CarouselItem[]>(
    () =>
      officers
        .map<CarouselItem | null>((officer) => {
          const src = resolveImageUrl(officer.media, 400);
          if (!src) return null;
          return {
            src,
            alt: officer.media?.alt || `${officer.name}, ${officer.role}`,
            title: officer.name,
            subtitle: officer.role,
          };
        })
        .filter((item): item is CarouselItem => item !== null),
    [officers],
  );

  const people = officers.filter((o) => Boolean(resolveImageUrl(o.media, 400)));
  const current = people[active] || people[0];
  if (!current) return null;
  const bio = OFFICER_BIOS[current.id] || OFFICER_BIOS[slug(current.name)] || '';

  return (
    <div className={styles.orbit}>
      <div className={styles.stage}>
        <CircularCarousel
          items={items}
          preset={compact ? 'cylinder' : 'orbit'}
          intro="rise"
          cardWidth={250}
          aspectRatio={0.8}
          autoplay="step"
          interval={4.5}
          gap={compact ? 16 : 70}
          frontPop={compact ? 0.16 : 0.32}
          curve={0}
          tilt={compact ? -14 : -17}
          perspective={1500}
          pauseOnHover
          stretch={0.36}
          fadeColor={fadeColor}
          depthFade={0.6}
          innerShade={0.34}
          cornerRadius={14}
          onChange={setActive}
          renderOverlay={(_, index) =>
            people[index] ? <OfficerLinks officer={people[index]} /> : null
          }
        />
      </div>

      <div className={styles.panel} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id || current.name}
            className={styles.panelInner}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.index} aria-hidden="true">
              {String(active + 1).padStart(2, '0')}
            </span>
            <span className={styles.role}>{current.role}</span>
            <h3 className={styles.name}>{current.name}</h3>
            {bio && <p className={styles.bio}>{bio}</p>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
