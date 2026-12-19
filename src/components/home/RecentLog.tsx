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
  const [scrollActive, setScrollActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const hoverIntent = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const spineRef = useRef<HTMLSpanElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const count = events.length;

  // Hovering a card previews its photo without pulling the scroll-driven green line.
  const preview = (index: number, immediate = false) => {
    clearTimeout(hoverIntent.current);
    if (immediate) setHovered(index);
    else hoverIntent.current = setTimeout(() => setHovered(index), 90);
  };
  const clearPreview = () => {
    clearTimeout(hoverIntent.current);
    setHovered(null);
  };
  useEffect(() => () => clearTimeout(hoverIntent.current), []);

  // Scroll-driven timeline: the green spine glides smoothly with frame-rate-independent
  // damping toward scroll progress and activates whichever event is at the focal line.
  useEffect(() => {
    if (count === 0) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let lastTime = 0;

    const applyProgress = (value: number) => {
      const fill = fillRef.current;
      if (fill) fill.style.transform = `scaleY(${value})`;
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      const diff = targetProgress - currentProgress;
      if (reducedMotion || Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        lastTime = 0;
        return;
      }

      // Frame-rate-independent exponential damping (silky on 60Hz & 144Hz)
      const factor = 1 - Math.exp(-11 * dt);
      currentProgress += diff * factor;
      applyProgress(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const measure = (snap = false) => {
      const spine = spineRef.current;
      if (!spine) return;

      const anchorY = window.innerHeight * 0.46;
      const spineRect = spine.getBoundingClientRect();
      const raw = spineRect.height > 0 ? (anchorY - spineRect.top) / spineRect.height : 0;
      targetProgress = Math.max(0, Math.min(1, raw));

      if (snap || reducedMotion) {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
      } else if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }

      let closestIdx = 0;
      let closestDist = Infinity;
      for (let i = 0; i < count; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height * 0.5;
        const dist = Math.abs(centerY - anchorY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      }
      setScrollActive((prev) => {
        if (prev !== closestIdx) {
          // User scrolled to a new station: hand photo control back to scroll.
          clearTimeout(hoverIntent.current);
          setHovered(null);
          return closestIdx;
        }
        return prev;
      });
    };

    const onScroll = () => measure(false);

    measure(true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count]);

  const active = hovered ?? scrollActive;
  const current = events[active];
  if (!current) return null;

  const currentVtools = vtoolsUrl(current);

  return (
    <div className={styles.log}>
      {/* ── Timeline ─────────────────────────────────────────────── */}
      <div className={styles.timeline} style={{ '--n': count } as CSSVars}>
        <span ref={spineRef} className={styles.spine} aria-hidden="true">
          <span className={styles.arrow} />
          {/* fills continuously with scroll progress */}
          <span
            ref={fillRef}
            className={styles.spineFill}
            style={{ transform: 'scaleY(0)' }}
          />
        </span>
        <ol className={styles.events}>
          {events.map((event, index) => {
            const date = formatDate(event.date);
            const isScrollActive = index === scrollActive;
            const isPassed = index < scrollActive;
            const isShown = index === active;
            const side = index % 2 === 0 ? styles.right : styles.left;
            const thumb = resolveImageUrl(event.media, 600);
            return (
              <li
                key={event.id}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`${styles.event} ${side}`}
                style={{ '--i': index } as CSSVars}
              >
                <span
                  className={`${styles.node} ${isPassed ? styles.nodePassed : ''} ${isScrollActive ? styles.nodeOn : ''}`}
                  aria-hidden="true"
                />
                <Link
                  href="/activities"
                  className={`${styles.entry} ${isShown ? styles.entryOn : ''}`}
                  onMouseEnter={() => preview(index)}
                  onMouseLeave={clearPreview}
                  onFocus={() => preview(index, true)}
                  onBlur={clearPreview}
                  aria-current={isShown ? 'true' : undefined}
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
