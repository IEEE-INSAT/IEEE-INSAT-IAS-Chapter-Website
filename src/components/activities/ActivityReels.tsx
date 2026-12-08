'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import Lightbox from '@/components/Lightbox';
import Screws from '@/components/ui/Screws';
import { resolveImageUrl, vtoolsUrl } from '@/lib/media';
import type {
  ChapterEvent,
  CSSVars,
  GalleryPhoto,
  LightboxPhoto,
  MediaAsset,
  MediaSource,
} from '@/types/site';
import styles from './ActivityReels.module.scss';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const MAX_PHOTOS = 15; // per band (the reel shows each photo twice for a seamless loop)
const ROLLERS = Array.from({ length: 24 }, (_, k) => k);

interface BandDef {
  id: string;
  label: string;
  description: string;
}

interface ReelPhoto {
  media: MediaAsset;
  alt: string;
  link: string;
}

// Order and wording of the bands. Conferences & talks and Bootcamp & competitions
// are not shown here; industrial visits have their own page (/visits).
const BANDS: BandDef[] = [
  {
    id: 'workshops',
    label: 'Workshops',
    description:
      'Hands-on technical training led by engineers and researchers: Summer Schools, Industrial IoT, Aspen HYSYS, CATIA, Lean manufacturing and computer vision.',
  },
  {
    id: 'ag',
    label: 'General Assemblies',
    description:
      'Where every mandate starts: the board presents its roadmap, the chapter welcomes its new members and the year takes shape.',
  },
  {
    id: 'events',
    label: 'Events',
    description:
      'Integration days, meetups, IASTAM and the moments that bring the IAS INSAT community together.',
  },
  {
    id: 'ieee-day',
    label: 'IEEE Day',
    description:
      'Our yearly celebration of IEEE, shared with the INSAT Student Branch and its chapters.',
  },
];

function photosFor(
  category: string,
  gallery: GalleryPhoto[],
  events: ChapterEvent[],
): ReelPhoto[] {
  const seen = new Set<string>();
  const out: ReelPhoto[] = [];
  const push = (
    path: string | null | undefined,
    alt: string,
    source?: MediaSource,
    link = '',
  ) => {
    if (!path || seen.has(path)) return;
    seen.add(path);
    const resolvedSource: MediaSource =
      source || (path.startsWith('/') ? 'local' : 'cloudinary');
    out.push({ media: { source: resolvedSource, path, alt }, alt, link });
  };
  // event photos first: they know their activity (and its IEEE vTools page)
  events
    .filter((e) => e.category === category)
    .forEach((e) =>
      (e.photos || []).forEach((path) =>
        push(path, `${e.title} — IEEE IAS INSAT`, undefined, vtoolsUrl(e)),
      ),
    );
  gallery
    .filter((g) => g.category === category)
    .forEach((g) => push(g.media?.path, g.media?.alt || g.caption, g.media?.source));
  return out.slice(0, MAX_PHOTOS);
}

export interface ActivityReelsProps {
  events?: ChapterEvent[];
  gallery?: GalleryPhoto[];
}

export default function ActivityReels({ events = [], gallery = [] }: ActivityReelsProps) {
  const reduce = useReducedMotion();
  const [lightbox, setLightbox] = useState<{ photos: LightboxPhoto[]; index: number | null }>({
    photos: [],
    index: null,
  });
  const category = useSearchParams()?.get('category') || '';
  const router = useRouter();

  // /activities?category=<band> jumps to that band
  useEffect(() => {
    if (!category) return undefined;
    if (category === 'industrial-visits') {
      router.replace('/visits');
      return undefined;
    }
    const timer = window.setTimeout(() => {
      document
        .getElementById(`reel-${category}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [category, router]);

  const bands = useMemo(
    () =>
      BANDS.map((band) => ({
        ...band,
        photos: photosFor(band.id, gallery, events),
        count: events.filter((e) => e.category === band.id).length,
      })).filter((band) => band.photos.length > 0),
    [events, gallery],
  );

  return (
    <div className={styles.reels}>
      {bands.map((band, i) => {
        const flip = i % 2 === 1; // plate on the right, strip running the other way
        const lightboxPhotos: LightboxPhoto[] = band.photos.map((p) => ({
          media: p.media,
          caption: p.alt || band.label,
          link: p.link,
        }));
        return (
          <section
            key={band.id}
            id={`reel-${band.id}`}
            className={styles.band}
            aria-labelledby={`band-${band.id}`}
          >
            <div className="container">
              <motion.header
                className={`${styles.head} ${flip ? styles.headFlip : ''}`}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <div className={styles.plate}>
                  <Screws size={6} inset={8} tilt={5} />
                  <h2 id={`band-${band.id}`} className={styles.plateTitle}>
                    {band.label}
                  </h2>
                  {band.id === 'workshops' && band.count > 0 && (
                    <span className={styles.plateCount}>
                      {band.count} {band.count === 1 ? 'activity' : 'activities'}
                    </span>
                  )}
                </div>
                <p className={styles.description}>{band.description}</p>
              </motion.header>
            </div>

            <div
              className={`${styles.strip} ${flip ? styles.stripReverse : ''}`}
              style={{ '--dur': `${Math.max(30, band.photos.length * 5)}s` } as CSSVars}
            >
              <div className={styles.track}>
                {[0, 1].map((copy) =>
                  band.photos.map((photo, idx) => {
                    const src = resolveImageUrl(photo.media, 600);
                    return (
                      <span key={`${copy}-${photo.media.path}`} className={styles.cell}>
                        <button
                          type="button"
                          className={styles.shot}
                          onClick={() => setLightbox({ photos: lightboxPhotos, index: idx })}
                          aria-label={copy ? undefined : `Open photo: ${photo.alt}`}
                          aria-hidden={copy ? 'true' : undefined}
                          tabIndex={copy ? -1 : 0}
                        >
                          {src && (
                            <img
                              src={src}
                              alt={copy ? '' : photo.alt}
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                        </button>
                      </span>
                    );
                  }),
                )}
              </div>
              {/* fixed rollers under the belt; their green rings turn with it */}
              <div className={styles.rollers} aria-hidden="true">
                {ROLLERS.map((k) => (
                  <span key={k} className={styles.roller} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <Lightbox
        photos={lightbox.photos}
        activeIndex={lightbox.index}
        onClose={() => setLightbox({ photos: [], index: null })}
        onNavigate={(index) => setLightbox((s) => ({ ...s, index }))}
      />
    </div>
  );
}
