'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, MapPin } from 'lucide-react';
import Link from 'next/link';
import { resolveImageUrl, vtoolsUrl } from '@/lib/media';
import Screws from '@/components/ui/Screws';
import styles from './RecentLog.module.scss';

const EASE = [0.22, 1, 0.36, 1];

const CATEGORY_LABEL = {
  'industrial-visits': 'Industrial visit',
  workshops: 'Workshop',
  competitions: 'Competition',
  events: 'Event',
  ag: 'General assembly',
};

function formatDate(isoDate) {
  const d = new Date(`${isoDate}T00:00:00`);
  return {
    day: d.toLocaleDateString('en-US', { day: '2-digit' }),
    month: d.toLocaleDateString('en-US', { month: 'short' }),
    year: d.getFullYear(),
  };
}

/**
 * Recent highlights.
 *  Left: a vertical timeline (newest at the top, arrow pointing up). Events sit
 *  alternately right and left of the spine, interleaved; each has a node on it.
 *  Right: a stack of photo prints. The selected event's print sits on top; the
 *  following ones wait behind it, offset and slightly turned. Selecting another
 *  event brings its print forward, like leafing through the stack.
 * Everything moves with transform/opacity transitions only (compositor).
 */
export default function RecentLog({ events = [] }) {
  const [active, setActive] = useState(0);
  const intent = useRef(0);
  const count = events.length;

  // Hover intent: only switch when the pointer rests on an event, not while sweeping past.
  const select = (index, immediate = false) => {
    clearTimeout(intent.current);
    if (immediate) setActive(index);
    else intent.current = setTimeout(() => setActive(index), 110);
  };
  useEffect(() => () => clearTimeout(intent.current), []);
  const current = events[active];
  if (!current) return null;

  return (
    <div className={styles.log}>
      {/* ── Timeline ─────────────────────────────────────────────── */}
      <div className={styles.timeline} style={{ '--n': count }}>
        <span className={styles.spine} aria-hidden="true">
          <span className={styles.arrow} />
          {/* fill from the top down to the selected event */}
          <span className={styles.spineFill} style={{ transform: `scaleY(${(active + 1) / count})` }} />
        </span>
        <ol className={styles.events}>
          {events.map((event, index) => {
            const date = formatDate(event.date);
            const isActive = index === active;
            const side = index % 2 === 0 ? styles.right : styles.left;
            return (
              <li key={event.id} className={`${styles.event} ${side}`} style={{ '--i': index }}>
                <span className={`${styles.node} ${isActive ? styles.nodeOn : ''}`} aria-hidden="true" />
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
                  {resolveImageUrl(event.media, 600) && (
                    <span className={styles.entryPhoto} aria-hidden="true">
                      <img src={resolveImageUrl(event.media, 600)} alt="" loading="lazy" decoding="async" />
                    </span>
                  )}
                  <span className={styles.date}>
                    <strong>{date.day}</strong>
                    <span>
                      {date.month} {date.year}
                    </span>
                  </span>
                  <span className={styles.entryBody}>
                    <span className={styles.entryCat}>{CATEGORY_LABEL[event.category] || event.category}</span>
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
            const src = resolveImageUrl(event.media, 1200) || resolveImageUrl(event.media, 400);
            if (!src) return null;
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
                  src={src}
                  alt={depth === 0 ? event.media?.alt || event.title : ''}
                  loading={depth <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className={styles.shade} style={{ opacity: Math.min(0.62, depth * 0.22) }} />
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
          <span className={styles.captionCat}>{CATEGORY_LABEL[current.category] || current.category}</span>
          <h3 className={styles.captionTitle}>{current.title}</h3>
          <p className={styles.captionText}>{current.description}</p>
          <span className={styles.captionFoot}>
            <span className={styles.captionPlace}>
              <MapPin size={14} aria-hidden="true" />
              {current.location}
            </span>
            {vtoolsUrl(current) && (
              <a className={styles.vtools} href={vtoolsUrl(current)} target="_blank" rel="noopener noreferrer">
                IEEE vTools <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
          </span>
        </motion.div>
      </div>
    </div>
  );
}
