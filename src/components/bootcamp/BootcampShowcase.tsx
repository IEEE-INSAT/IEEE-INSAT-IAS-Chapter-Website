'use client';

import { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import Lightbox from '@/components/Lightbox';
import { resolveImageUrl } from '@/lib/media';
import type { BootcampEdition, LightboxPhoto } from '@/types/site';
import styles from '@/app/bootcamp/bootcamp.module.scss';
import Eyebrow from '@/components/ui/Eyebrow';
import IndustrialButton from '@/components/ui/IndustrialButton';
import Screws from '@/components/ui/Screws';

export interface BootcampShowcaseProps {
  editions: BootcampEdition[];
}

export default function BootcampShowcase({ editions }: BootcampShowcaseProps) {
  const [selectedEdition, setSelectedEdition] = useState(editions[0]?.edition || '5.0');
  const [lightboxState, setLightboxState] = useState<{
    photos: LightboxPhoto[];
    index: number | null;
  }>({ photos: [], index: null });

  const current = editions.find((e) => e.edition === selectedEdition) || editions[0];
  if (!current) return null;

  const openEditionGallery = (index: number) => {
    const mapped: LightboxPhoto[] = current.photos.map((media) => ({
      caption: `Bootcamp ${current.edition} — ${current.theme}`,
      date: current.date,
      media,
    }));
    setLightboxState({ photos: mapped, index });
  };

  return (
    <>
      {/* Edition selector & flagship overview */}
      <section className={styles.section} aria-labelledby="editions-heading">
        <div className="container">
          <div className={styles.editionBar}>
            <div>
              <Eyebrow>Five Editions at INSAT</Eyebrow>
              <h2 id="editions-heading" className={styles.sectionTitle}>
                Explore Editions
              </h2>
            </div>

            <div className={styles.editionTabs} role="tablist" aria-label="Bootcamp editions">
              {editions.map((ed) => {
                const active = ed.edition === selectedEdition;
                return (
                  <button
                    key={ed.edition}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedEdition(ed.edition)}
                    className={`${styles.editionBtn} ${active ? styles.editionActive : ''}`}
                  >
                    <span>Bootcamp {ed.edition}</span>
                    <small>{ed.year}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.editionCard}>
            <Screws tilt={2.5} size={9} inset={12} />
            <div className={styles.editionCopy}>
              <span className={styles.editionCode}>EDITION {current.edition}</span>
              <h3 className={styles.editionTheme}>{current.theme}</h3>

              <div className={styles.metaRow}>
                <span>
                  <Calendar size={14} aria-hidden="true" />
                  {current.date}
                </span>
                <span>
                  <MapPin size={14} aria-hidden="true" />
                  {current.location}
                </span>
              </div>

              <p className={styles.summary}>{current.summary}</p>

              <ul className={styles.highlights}>
                {current.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className={styles.ctaRow}>
                <IndustrialButton href="/contact" tone="ember">
                  Sponsor or Partner
                </IndustrialButton>
                {current.vtools && (
                  <IndustrialButton href={current.vtools} variant="ghost" external>
                    IEEE vTools
                  </IndustrialButton>
                )}
              </div>
            </div>

            <div className={styles.editionMediaGrid}>
              {current.photos.map((media, idx) => {
                const src = resolveImageUrl(media, 400);
                return (
                  <button
                    key={media.path || idx}
                    type="button"
                    onClick={() => openEditionGallery(idx)}
                    className={styles.mediaTile}
                    aria-label={`Open ${media.alt} in lightbox`}
                  >
                    {src && (
                      <img
                        src={src}
                        alt={media.alt}
                        loading="lazy"
                        className={styles.mediaImg}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        photos={lightboxState.photos}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState({ photos: [], index: null })}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
      />
    </>
  );
}
