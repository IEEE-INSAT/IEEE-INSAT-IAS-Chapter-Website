'use client';

import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { resolveImageUrl } from '@/lib/media';
import type { LightboxPhoto } from '@/types/site';
import styles from './Lightbox.module.scss';

export interface LightboxProps {
  photos: LightboxPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function Lightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const current = isOpen && activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && photos.length > 1) {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft' && photos.length > 1) {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || !current || activeIndex === null) return null;

  // Strictly requests the 1600px resolution ONLY when opened in Lightbox
  const fullSrc = resolveImageUrl(current.media, 1600);

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.media?.alt || 'Image viewer'}
      onClick={onClose}
    >
      <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
        <div className={styles.topBar}>
          <span className={styles.counter}>
            {activeIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close lightbox"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.imageFrame}>
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
              className={`${styles.navBtn} ${styles.prevBtn}`}
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}

          {fullSrc && (
            <img
              src={fullSrc}
              alt={current.media?.alt || current.caption || 'IEEE IAS INSAT photo'}
              className={styles.fullImage}
            />
          )}

          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % photos.length)}
              className={`${styles.navBtn} ${styles.nextBtn}`}
              aria-label="Next photo"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </div>

        {(current.caption || current.date || current.link) && (
          <div className={styles.captionBar}>
            <p className={styles.caption}>{current.caption}</p>
            {current.date && <span className={styles.date}>{current.date}</span>}
            {current.link && (
              <a
                className={styles.vtools}
                href={current.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                IEEE vTools <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
