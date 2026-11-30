'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OFFICER_BIOS } from '@/lib/siteData';
import { resolveImageUrl } from '@/lib/media';
import CircularCarousel, { Digits } from './CircularCarousel';
import styles from './OfficersOrbit.module.scss';

const slug = (text = '') =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/**
 * Executive board as a 3D orbit (React Bits CircularCarousel) with a description
 * panel for the officer currently at the front.
 */
export default function OfficersOrbit({ officers = [], fadeColor = '#163b27' }) {
  const [active, setActive] = useState(0);

  const items = useMemo(
    () =>
      officers
        .map((officer) => ({
          src: resolveImageUrl(officer.media, 400),
          alt: officer.media?.alt || `${officer.name}, ${officer.role}`,
          title: officer.name,
          subtitle: officer.role,
        }))
        .filter((item) => item.src),
    [officers],
  );

  const people = officers.filter((o) => resolveImageUrl(o.media, 400));
  const current = people[active] || people[0];
  if (!current) return null;
  const bio = OFFICER_BIOS[current.id] || OFFICER_BIOS[slug(current.name)] || '';

  return (
    <div className={styles.orbit}>
      <div className={styles.stage}>
        <CircularCarousel
          items={items}
          preset="orbit"
          intro="rise"
          cardWidth={250}
          aspectRatio={0.8}
          autoplay="step"
          interval={4.5}
          gap={70}
          frontPop={0.32}
          curve={0}
          tilt={-12}
          perspective={1500}
          pauseOnHover
          stretch={0.36}
          fadeColor={fadeColor}
          depthFade={0.6}
          innerShade={0.34}
          cornerRadius={14}
          onChange={setActive}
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

        <div className={styles.meta}>
          <span className={styles.count}>
            <Digits value={active + 1} />
            <span className={styles.slash}>/</span>
            <span>{String(people.length).padStart(2, '0')}</span>
          </span>
          <span className={styles.hint}>Drag the ring or click a portrait</span>
        </div>
      </div>
    </div>
  );
}
