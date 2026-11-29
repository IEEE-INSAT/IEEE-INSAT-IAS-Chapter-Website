'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, ChevronDown, MapPin } from 'lucide-react';
import Lightbox from '@/components/Lightbox';
import { resolveImageUrl } from '@/lib/media';
import styles from '@/app/bootcamp/bootcamp.module.scss';

export default function BootcampShowcase({ editions, faq }) {
  const [selectedEdition, setSelectedEdition] = useState(editions[0]?.edition || '5.0');
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxState, setLightboxState] = useState({ photos: [], index: null });

  const current = editions.find((e) => e.edition === selectedEdition) || editions[0];

  const openEditionGallery = (index) => {
    const mapped = current.photos.map((media, i) => ({
      id: `${current.edition}-${i}`,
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
              <span className={styles.eyebrow}>Five Editions at INSAT</span>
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
                <Link href="/contact" className={styles.primaryBtn}>
                  <span>Sponsor or Partner</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/activities?category=competitions" className={styles.outlineBtn}>
                  All Competitions
                </Link>
              </div>
            </div>

            <div className={styles.editionMediaGrid}>
              {current.photos.map((media, idx) => {
                const src = resolveImageUrl(media, 400);
                return (
                  <button
                    key={media.path}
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

      {/* FAQ Accordion */}
      <section className={styles.sectionAlt} aria-labelledby="faq-heading">
        <div className="container">
          <div className={styles.faqLayout}>
            <div>
              <span className={styles.eyebrow}>Questions</span>
              <h2 id="faq-heading" className={styles.sectionTitle}>
                Frequently Asked
              </h2>
              <p className={styles.faqLead}>
                Everything students and industrial partners need to know about joining
                or supporting the IEEE IAS INSAT Industrial Bootcamp.
              </p>
            </div>

            <div className={styles.faqList}>
              {faq.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className={styles.faqItem}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className={styles.faqTrigger}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        className={`${styles.faqChevron} ${isOpen ? styles.chevronOpen : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && <p className={styles.faqAnswer}>{item.answer}</p>}
                  </div>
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
