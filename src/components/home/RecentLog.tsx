'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, MapPin } from 'lucide-react';
import Link from 'next/link';
import { resolveImageUrl, vtoolsUrl } from '@/lib/media';
import type { CSSVars, FeaturedEvent } from '@/types/site';
import Screws from '@/components/ui/Screws';
import styles from './RecentLog.module.scss';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CATEGORY_LABEL: Record<string, string> = {
  'industrial-visits': 'Industrial visit',
  workshops: 'Workshop',
  competitions: 'Competition',
  events: 'Event',
  ag: 'General assembly',
};

interface FormattedDate {
  day: string;
  month: string;
  year: number;
}

function formatDate(isoDate: string): FormattedDate {
  const d = new Date(`${isoDate}T00:00:00`);
  return {
    day: d.toLocaleDateString('en-US', { day: '2-digit' }),
    month: d.toLocaleDateString('en-US', { month: 'short' }),
    year: d.getFullYear(),
  };
}

export interface RecentLogProps {
  events?: FeaturedEvent[];
}

export default function RecentLog({ events = [] }: RecentLogProps) {
  const [active, setActive] = useState(0);
  const intent = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const count = events.length;

  // Hover intent: only switch when the pointer rests on an event, not while sweeping past.
  const select = (index: number, immediate = false) => {
    clearTimeout(intent.current);
    if (immediate) setActive(index);
    else intent.current = setTimeout(() => setActive(index), 110);
  };
  useEffect(() => () => clearTimeout(intent.current), []);

  const current = events[active];
  if (!current) return null;

  const currentVtools = vtoolsUrl(current);

  return (
    <div className={styles.log}>
      {/* ── Timeline ─────────────────────────────────────────────── */}
      <div className={styles.timeline} style={{ '--n': count } as CSSVars}>
        <span className={styles.spine} aria-hidden="true">
          <span className={styles.arrow} />
          {/* fill from the top down to the selected event */}
          <span
            className={styles.spineFill}
            style={{ transform: `scaleY(${(active + 1) / count})` }}
          />
        </span>
        <ol className={styles.events}>
          {events.map((event, index) => {
            const date = formatDate(event.date);
            const isActive = index === active;
            const side = index % 2 === 0 ? styles.right : styles.left;
            const thumb = resolveImageUrl(event.media, 600);
            return (
              <li
                key={event.id}
                className={`${styles.event} ${side}`}
                style={{ '--i': index } as CSSVars}
              >
                <span
                  className={`${styles.node} ${isActive ? styles.nodeOn : ''}`}
                  aria-hidden="true"
                />
                <Link
                  href="/activities"
                  className={`${styles.entry} ${isActive ? styles.entryOn : ''}`}
                  onMouseEnter={() => select(index)}
                  onMouseLeave={() => clearTimeout(intent.current)}
                  onFocus={() => select(index, true)}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <Screws size={7} inset={8} tilt={6} />
                  {/* phones: the photo rides in the card itself (the print stack is desktop only) */}
                  {thumb && (
                    <span className={styles.entryPhoto} aria-hidden="true">
                      <img src={thumb} alt="" loading="lazy" decoding="async" />
                    </span>
                  )}
                  <span className={styles.date}>
                    <strong>{date.day}</strong>
                    <span>
                      {date.month} {date.year}
                    </span>
                  </span>
                  <span className={styles.entryBody}>
                    <span className={styles.entryCat}>
                      {CATEGORY_LABEL[event.category] || event.category}
                    </span>
                    <span className={styles.entryTitle}>{event.title}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ── Stack of prints ───────────────────────────────────────── */}
      <div className={styles.viewer}>
        <div className={styles.stack}>
          {events.map((event, index) => {
            const smSrc = resolveImageUrl(event.media, 600);
            const mdSrc = resolveImageUrl(event.media, 1200) || smSrc;
            if (!mdSrc) return null;
            const depth = (index - active + count) % count; // 0 = on top
            const side = index % 2 === 0 ? 1 : -1;
            const hidden = depth > 3;
            return (
              <figure
                key={event.id}
                className={styles.print}
                style={{
                  zIndex: count - depth,
                  opacity: hidden ? 0 : 1,
                  transform:
                    depth === 0
                      ? 'translate3d(0, 0, 0) rotate(0deg) scale(1)'
                      : `translate3d(${depth * 16}px, ${-depth * 12}px, 0) rotate(${side * depth * 1.8}deg) scale(${1 - depth * 0.05})`,
                }}
                aria-hidden={depth === 0 ? undefined : 'true'}
              >
                <img
                  src={smSrc || mdSrc}
                  srcSet={smSrc && smSrc !== mdSrc ? `${smSrc} 560w, ${mdSrc} 1100w` : undefined}
                  sizes="(max-width: 1023px) 1px, 42vw"
                  alt={depth === 0 ? event.media?.alt || event.title : ''}
                  loading="lazy"
                  decoding="async"
                />
                <span
                  className={styles.shade}
                  style={{ opacity: Math.min(0.62, depth * 0.22) }}
                />
              </figure>
            );
          })}
        </div>

        {/* Caption on a label plate under the stack: a short fade-up (small area). */}
        <motion.div
          key={current.id}
          className={styles.caption}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE, delay: 0.12 }}
        >
          <span className={styles.captionCat}>
            {CATEGORY_LABEL[current.category] || current.category}
          </span>
          <h3 className={styles.captionTitle}>{current.title}</h3>
          <p className={styles.captionText}>{current.description}</p>
          <span className={styles.captionFoot}>
            <span className={styles.captionPlace}>
              <MapPin size={14} aria-hidden="true" />
              {current.location}
            </span>
            {currentVtools && (
              <a
                className={styles.vtools}
                href={currentVtools}
                target="_blank"
                rel="noopener noreferrer"
              >
                IEEE vTools <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
