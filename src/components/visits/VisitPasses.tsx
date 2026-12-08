'use client';

import { useMemo, useState } from 'react';
import { motion, useReducedMotion, type MotionStyle } from 'motion/react';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import Lightbox from '@/components/Lightbox';
import { resolveImageUrl, vtoolsUrl } from '@/lib/media';
import type { ChapterEvent, LightboxPhoto, MediaAsset } from '@/types/site';
import styles from './VisitPasses.module.scss';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// IAS damped sinusoid used as the pass "signature" line.
const SIGNATURE =
  'M0 12 H70 C78 12 80 2 88 2 C96 2 98 12 104 12 C110 12 112 21 118 21 C124 21 126 12 131 12 C135 12 137 7 141 7 C145 7 146 12 150 12 H220';

function company(title = ''): string {
  return title.replace(/^industrial\s+visit\s*(to|at|—|–|-|:)?\s*/i, '').trim() || title;
}

function formatDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

const media = (path: string, alt: string): MediaAsset => ({
  source: path.startsWith('/') ? 'local' : 'cloudinary',
  path,
  alt,
});

export interface VisitPassesProps {
  events?: ChapterEvent[];
}

export default function VisitPasses({ events = [] }: VisitPassesProps) {
  const reduce = useReducedMotion();
  const [lightbox, setLightbox] = useState<{ photos: LightboxPhoto[]; index: number | null }>({
    photos: [],
    index: null,
  });

  const visits = useMemo(
    () =>
      events
        .filter((e) => e.category === 'industrial-visits' && e.photos?.length)
        .sort((a, b) => String(b.date).localeCompare(String(a.date))),
    [events],
  );

  return (
    <section className={styles.section} aria-label="Industrial visits">
      <div className="container">
        <ol className={styles.grid}>
          {visits.map((visit, i) => {
            const name = company(visit.title);
            const link = vtoolsUrl(visit);
            const photos: LightboxPhoto[] = visit.photos.map((p, k) => ({
              media: media(p, `${name} — photo ${k + 1}`),
              caption: name,
              link,
            }));
            const coverSrc = resolveImageUrl(media(visit.photos[0], name), 1200);
            const slotStyle: MotionStyle & Record<`--${string}`, string | number> = {
              '--tilt': `${i % 2 ? 1 : -1}deg`,
            };
            return (
              <motion.li
                key={visit.id}
                className={styles.slot}
                style={slotStyle}
                initial={reduce ? false : { opacity: 0, y: -24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: EASE, delay: (i % 2) * 0.08 }}
              >
                <span className={styles.clip} aria-hidden="true" />
                <article className={styles.pass}>
                  <span className={styles.slotHole} aria-hidden="true" />
                  <span className={styles.band}>
                    <strong>VISITOR</strong>
                    <span>IEEE IAS INSAT</span>
                  </span>
                  <button
                    type="button"
                    className={styles.photo}
                    onClick={() => setLightbox({ photos, index: 0 })}
                    aria-label={`${name}: open ${photos.length} photo${photos.length > 1 ? 's' : ''}`}
                  >
                    {coverSrc && <img src={coverSrc} alt="" loading="lazy" decoding="async" />}
                    <span className={styles.passNo}>
                      N° {String(visits.length - i).padStart(2, '0')}
                    </span>
                  </button>
                  <span className={styles.body}>
                    <span className={styles.company}>{name}</span>
                    <span className={styles.row}>
                      <Calendar aria-hidden="true" />
                      {formatDate(visit.date)}
                    </span>
                    {visit.location && (
                      <span className={styles.row}>
                        <MapPin aria-hidden="true" />
                        {visit.location}
                      </span>
                    )}
                    {link && (
                      <a
                        className={styles.vtools}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        IEEE vTools <ExternalLink aria-hidden="true" />
                      </a>
                    )}
                  </span>
                  <svg
                    className={styles.signature}
                    viewBox="0 0 220 24"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d={SIGNATURE} />
                  </svg>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>

      <Lightbox
        photos={lightbox.photos}
        activeIndex={lightbox.index}
        onClose={() => setLightbox({ photos: [], index: null })}
        onNavigate={(index) => setLightbox((s) => ({ ...s, index }))}
      />
    </section>
  );
}
