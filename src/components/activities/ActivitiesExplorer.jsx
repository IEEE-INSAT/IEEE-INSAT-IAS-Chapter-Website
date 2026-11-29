'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  MapPin,
} from 'lucide-react';
import Lightbox from '@/components/Lightbox';
import { resolveImageUrl } from '@/lib/media';
import styles from '@/app/activities/activities.module.scss';

const CATEGORIES = [
  { id: 'all', label: 'All Activities' },
  { id: 'ag', label: 'General Assemblies (AG)' },
  { id: 'events', label: 'Events' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'industrial-visits', label: 'Industrial Visits' },
  { id: 'competitions', label: 'Bootcamp & Competitions' },
  { id: 'conferences-and-talks', label: 'Conferences & Talks' },
  { id: 'ieee-day', label: 'IEEE Day' },
];

const PHOTOS_PER_PAGE = 12;
const EVENTS_PER_PAGE = 12;

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatCategoryLabel(cat) {
  const found = CATEGORIES.find((c) => c.id === cat);
  return found ? found.label : cat;
}

export default function ActivitiesExplorer({ events, gallery }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCategory = searchParams?.get('category') || 'all';

  const validCategory = CATEGORIES.some((c) => c.id === urlCategory)
    ? urlCategory
    : 'all';

  const [activeCategory, setActiveCategory] = useState(validCategory);
  const [eventPage, setEventPage] = useState(1);
  const [galleryPage, setGalleryPage] = useState(1);
  const [lightboxState, setLightboxState] = useState({ photos: [], index: null });

  useEffect(() => {
    setActiveCategory(validCategory);
    setEventPage(1);
    setGalleryPage(1);
  }, [validCategory]);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setEventPage(1);
    setGalleryPage(1);
    if (catId === 'all') {
      router.replace('/activities', { scroll: false });
    } else {
      router.replace(`/activities?category=${catId}`, { scroll: false });
    }
  };

  const filteredEvents = useMemo(() => {
    if (activeCategory === 'all') return events;
    return events.filter((ev) => ev.category === activeCategory);
  }, [events, activeCategory]);

  const filteredGallery = useMemo(() => {
    if (activeCategory === 'all') return gallery;
    if (activeCategory === 'conferences-and-talks') {
      return gallery.filter((p) => p.category === 'events');
    }
    return gallery.filter((p) => p.category === activeCategory);
  }, [gallery, activeCategory]);

  const totalEventPages = Math.max(1, Math.ceil(filteredEvents.length / EVENTS_PER_PAGE));
  const pagedEvents = filteredEvents.slice(
    (eventPage - 1) * EVENTS_PER_PAGE,
    eventPage * EVENTS_PER_PAGE
  );

  const totalGalleryPages = Math.max(1, Math.ceil(filteredGallery.length / PHOTOS_PER_PAGE));
  const pagedGallery = filteredGallery.slice(
    (galleryPage - 1) * PHOTOS_PER_PAGE,
    galleryPage * PHOTOS_PER_PAGE
  );

  const openEventPhotos = (event) => {
    if (!event.photos || event.photos.length === 0) return;
    const mapped = event.photos.map((path, i) => ({
      id: `${event.id}-${i}`,
      caption: event.title,
      date: formatDate(event.date),
      media: { source: 'local', path, alt: `${event.title} — photo ${i + 1}` },
    }));
    setLightboxState({ photos: mapped, index: 0 });
  };

  const openGalleryPhoto = (localIndex) => {
    const globalIndex = (galleryPage - 1) * PHOTOS_PER_PAGE + localIndex;
    setLightboxState({ photos: filteredGallery, index: globalIndex });
  };

  return (
    <>
      {/* Category Filter Bar */}
      <section className={styles.filterBar} aria-label="Filter activities by category">
        <div className={`container ${styles.filterInner}`}>
          <div className={styles.tabs} role="tablist">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`${styles.tabBtn} ${active ? styles.tabActive : ''}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <span className={styles.summaryMeta}>
            {filteredEvents.length} events · {filteredGallery.length} photos
          </span>
        </div>
      </section>

      {/* Events & Visits Grid */}
      <section className={styles.section} aria-labelledby="events-list-heading">
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.eyebrow}>Field Reports &amp; Sessions</span>
              <h2 id="events-list-heading" className={styles.sectionTitle}>
                {activeCategory === 'all'
                  ? 'Chapter Activities Archive'
                  : formatCategoryLabel(activeCategory)}
              </h2>
            </div>
            <span className={styles.pageInfo}>
              Page {eventPage} of {totalEventPages}
            </span>
          </div>

          {pagedEvents.length === 0 ? (
            <p className={styles.emptyNote}>No events recorded in this category yet.</p>
          ) : (
            <div className={styles.eventsGrid}>
              {pagedEvents.map((ev) => {
                const coverPath = ev.photos?.[0] || null;
                const coverSrc = coverPath
                  ? resolveImageUrl({ source: 'local', path: coverPath }, 400)
                  : null;
                return (
                  <article key={ev.id} className={styles.eventCard}>
                    {coverSrc && (
                      <button
                        type="button"
                        onClick={() => openEventPhotos(ev)}
                        className={styles.coverBtn}
                        aria-label={`View photos from ${ev.title}`}
                      >
                        <img
                          src={coverSrc}
                          alt={`${ev.title} — IEEE IAS INSAT`}
                          loading="lazy"
                          className={styles.coverImg}
                        />
                        {ev.photos.length > 1 && (
                          <span className={styles.photoCount}>
                            <Images size={13} aria-hidden="true" />
                            {ev.photos.length}
                          </span>
                        )}
                      </button>
                    )}

                    <div className={styles.eventBody}>
                      <div className={styles.metaRow}>
                        <span className={styles.catLabel}>
                          {formatCategoryLabel(ev.category)}
                        </span>
                        {ev.date && (
                          <span className={styles.metaItem}>
                            <Calendar size={13} aria-hidden="true" />
                            {formatDate(ev.date)}
                          </span>
                        )}
                      </div>

                      <h3 className={styles.eventTitle}>{ev.title}</h3>

                      {ev.location && (
                        <p className={styles.location}>
                          <MapPin size={13} aria-hidden="true" />
                          <span>{ev.location}</span>
                        </p>
                      )}

                      {ev.description && (
                        <p className={styles.eventDesc}>{ev.description}</p>
                      )}

                      <div className={styles.cardFooter}>
                        {ev.photos?.length > 0 && (
                          <button
                            type="button"
                            onClick={() => openEventPhotos(ev)}
                            className={styles.cardAction}
                          >
                            View {ev.photos.length === 1 ? 'photo' : `${ev.photos.length} photos`}
                          </button>
                        )}
                        {ev.sourceUrl && (
                          <a
                            href={ev.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.vtoolsLink}
                          >
                            <span>IEEE vTools</span>
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {totalEventPages > 1 && (
            <nav className={styles.pagination} aria-label="Events pagination">
              <button
                type="button"
                onClick={() => setEventPage((p) => Math.max(1, p - 1))}
                disabled={eventPage === 1}
                className={styles.pageBtn}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div className={styles.pageNumbers}>
                {Array.from({ length: totalEventPages }, (_, idx) => idx + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setEventPage(num)}
                    className={`${styles.numBtn} ${eventPage === num ? styles.numActive : ''}`}
                    aria-current={eventPage === num ? 'page' : undefined}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setEventPage((p) => Math.min(totalEventPages, p + 1))}
                disabled={eventPage === totalEventPages}
                className={styles.pageBtn}
              >
                <span>Next</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* Curated Photo Gallery (strictly 12 photos/page, lazy loading, 1600px Lightbox on click) */}
      <section id="gallery" className={styles.sectionAlt} aria-labelledby="gallery-heading">
        <div className="container">
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.eyebrow}>Visual Archive · 12 Photos Per Page</span>
              <h2 id="gallery-heading" className={styles.sectionTitle}>
                Photo Gallery
              </h2>
            </div>
            <span className={styles.pageInfo}>
              Showing {filteredGallery.length === 0 ? 0 : (galleryPage - 1) * PHOTOS_PER_PAGE + 1}–
              {Math.min(galleryPage * PHOTOS_PER_PAGE, filteredGallery.length)} of{' '}
              {filteredGallery.length}
            </span>
          </div>

          {pagedGallery.length === 0 ? (
            <p className={styles.emptyNote}>No photos available for this category yet.</p>
          ) : (
            <div className={styles.galleryGrid}>
              {pagedGallery.map((photo, idx) => {
                const thumbSrc = resolveImageUrl(photo.media, 400);
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => openGalleryPhoto(idx)}
                    className={styles.galleryTile}
                    aria-label={`Open ${photo.caption} in lightbox`}
                  >
                    {thumbSrc && (
                      <img
                        src={thumbSrc}
                        alt={photo.media.alt}
                        loading="lazy"
                        className={styles.galleryImg}
                      />
                    )}
                    <span className={styles.tileCaption}>
                      <strong>{photo.caption}</strong>
                      {photo.date && <small>{photo.date}</small>}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {totalGalleryPages > 1 && (
            <nav className={styles.pagination} aria-label="Gallery pagination">
              <button
                type="button"
                onClick={() => setGalleryPage((p) => Math.max(1, p - 1))}
                disabled={galleryPage === 1}
                className={styles.pageBtn}
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div className={styles.pageNumbers}>
                {Array.from({ length: totalGalleryPages }, (_, idx) => idx + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setGalleryPage(num)}
                    className={`${styles.numBtn} ${galleryPage === num ? styles.numActive : ''}`}
                    aria-current={galleryPage === num ? 'page' : undefined}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setGalleryPage((p) => Math.min(totalGalleryPages, p + 1))}
                disabled={galleryPage === totalGalleryPages}
                className={styles.pageBtn}
              >
                <span>Next</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </nav>
          )}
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
