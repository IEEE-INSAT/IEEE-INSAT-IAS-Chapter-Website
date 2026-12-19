// Static export: these run once at build time (GitHub Actions) and are baked into the HTML.
// React cache() dedupes calls made by several pages during the same build.
import { cache } from 'react';
import { createPublicClient } from '@/lib/supabase/server';
import { ALL_EVENTS, GALLERY_PHOTOS } from '@/lib/catalogData';
import {
  EXECUTIVE_BOARD_2026_2027,
  FEATURED_COVERS,
  FEATURED_EVENTS,
  PREVIOUS_BOARD_2025_2026,
  HIDDEN_PHOTOS,
} from '@/lib/siteData';
import type {
  ChapterEvent,
  FeaturedEvent,
  GalleryPhoto,
  MediaSource,
  Officer,
  OfficersData,
  PreviousOfficer,
} from '@/types/site';

interface DbEventRow {
  id: string;
  slug: string | null;
  title: string;
  event_date: string | null;
  category: string;
  location: string | null;
  description: string | null;
  source_url: string | null;
  featured: boolean;
}

interface DbEventPhotoRow {
  id: string;
  source: MediaSource;
  path: string;
  alt_text: string | null;
  event_id: string | null;
}

interface DbOfficerRow {
  id: string;
  name: string;
  role: string;
  short_role: string;
  mandate: string;
  display_order: number;
  is_current: boolean;
}

interface DbOfficerPhotoRow {
  id: string;
  source: MediaSource;
  path: string;
  alt_text: string | null;
  officer_id: string | null;
}

interface DbGalleryPhotoRow {
  id: string;
  source: MediaSource;
  path: string;
  alt_text: string | null;
  caption: string | null;
  section: string | null;
  category: string | null;
  taken_date: string | null;
}

function getInitials(name = ''): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

const DEV_CACHE_TTL_MS = 5 * 60_000;
const QUERY_TIMEOUT_MS = process.env.NODE_ENV === 'development' ? 1200 : 8000;

interface DevCacheEntry<T> {
  expiresAt: number;
  promise: Promise<T>;
  refreshing?: boolean;
}

const devCacheGlobal = globalThis as typeof globalThis & {
  __iasDevDataCache?: Map<string, DevCacheEntry<unknown>>;
};

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<T>((resolve) => {
    timer = setTimeout(() => resolve(fallback), ms);
  });
  return Promise.race([
    promise.finally(() => {
      if (timer !== undefined) clearTimeout(timer);
    }),
    timeout,
  ]);
}

function withDevCache<T>(key: string, loader: () => Promise<T>): Promise<T> {
  if (process.env.NODE_ENV !== 'development') {
    return loader();
  }
  const store = (devCacheGlobal.__iasDevDataCache ??= new Map());
  const now = Date.now();
  const hit = store.get(key) as DevCacheEntry<T> | undefined;
  if (hit) {
    if (hit.expiresAt <= now && !hit.refreshing) {
      // Stale-while-revalidate: serve immediately and refresh in background
      hit.refreshing = true;
      loader()
        .then((fresh) => {
          store.set(key, {
            expiresAt: Date.now() + DEV_CACHE_TTL_MS,
            promise: Promise.resolve(fresh),
          });
        })
        .catch(() => {
          hit.refreshing = false;
        });
    }
    return hit.promise;
  }
  const promise = loader();
  store.set(key, { expiresAt: now + DEV_CACHE_TTL_MS, promise });
  return promise;
}

const loadPublicEvents = cache((): Promise<ChapterEvent[]> =>
  withDevCache('public-events', () =>
    withTimeout(
      (async () => {
        const supabase = createPublicClient();
        if (!supabase) return ALL_EVENTS;

  try {
    const [{ data: events, error: evErr }, { data: photos, error: phErr }] =
      await Promise.all([
        supabase
          .from('events')
          .select('id, slug, title, event_date, category, location, description, source_url, featured')
          .order('event_date', { ascending: false, nullsFirst: false }),
        supabase
          .from('photos')
          .select('id, source, path, alt_text, event_id')
          .not('event_id', 'is', null),
      ]);

    const typedEvents = events as DbEventRow[] | null;
    const typedPhotos = photos as DbEventPhotoRow[] | null;

    if (evErr || !typedEvents || typedEvents.length === 0) {
      return ALL_EVENTS;
    }

    const photoMap = new Map<string, string[]>();
    if (!phErr && Array.isArray(typedPhotos)) {
      for (const ph of typedPhotos) {
        if (!ph.event_id) continue;
        const arr = photoMap.get(ph.event_id) || [];
        arr.push(ph.path);
        photoMap.set(ph.event_id, arr);
      }
    }

    return typedEvents.map((ev) => ({
      id: ev.slug || ev.id,
      dbId: ev.id,
      title: ev.title,
      date: ev.event_date || '',
      category: ev.category,
      location: ev.location || '',
      description: ev.description || '',
      sourceUrl: ev.source_url || '',
      featured: Boolean(ev.featured),
      photos: photoMap.get(ev.id) || [],
    }));
  } catch {
    return ALL_EVENTS;
  }
      })(),
      QUERY_TIMEOUT_MS,
      ALL_EVENTS
    )
  )
);

// Photos removed from the site on request (posters, duplicates…). They are dropped
// whatever the source: Supabase at build time or the bundled catalogue fallback.
const isHidden = (path = ''): boolean =>
  HIDDEN_PHOTOS.some((hidden) => path.endsWith(hidden));

export const getPublicEvents = cache(async (): Promise<ChapterEvent[]> =>
  (await loadPublicEvents()).map((ev) => ({
    ...ev,
    photos: (ev.photos || []).filter((path) => !isHidden(path)),
  }))
);

export const getPublicFeaturedEvents = cache(async (): Promise<FeaturedEvent[]> => {
  const events = await getPublicEvents();
  const withPhotos = events.filter((e) => e.photos && e.photos.length > 0);
  if (withPhotos.length === 0) return FEATURED_EVENTS;

  return withPhotos.slice(0, 6).map((e) => {
    const cover = FEATURED_COVERS[e.id];
    const path = cover?.path || e.photos[0];
    const source: MediaSource =
      path.startsWith('http') || !path.startsWith('/') ? 'cloudinary' : 'local';
    return {
      id: e.id,
      title: e.title,
      date: e.date,
      category: e.category,
      location: e.location || 'INSAT, Tunis',
      description: e.description,
      sourceUrl: e.sourceUrl || '',
      media: {
        source,
        path,
        alt: cover?.alt || `${e.title} — IEEE IAS INSAT`,
      },
    };
  });
});

const FALLBACK_OFFICERS: OfficersData = {
  current: EXECUTIVE_BOARD_2026_2027,
  previous: PREVIOUS_BOARD_2025_2026,
};

export const getPublicOfficers = cache((): Promise<OfficersData> =>
  withDevCache('public-officers', () =>
    withTimeout(
      (async () => {
        const supabase = createPublicClient();
        if (!supabase) {
          return FALLBACK_OFFICERS;
        }

  try {
    const [{ data: officers, error: offErr }, { data: photos }] = await Promise.all([
      supabase
        .from('officers')
        .select('id, name, role, short_role, mandate, display_order, is_current')
        .order('display_order', { ascending: true }),
      supabase
        .from('photos')
        .select('id, source, path, alt_text, officer_id')
        .eq('section', 'officer'),
    ]);

    const typedOfficers = officers as DbOfficerRow[] | null;
    const typedPhotos = photos as DbOfficerPhotoRow[] | null;

    if (offErr || !typedOfficers || typedOfficers.length === 0) {
      return {
        current: EXECUTIVE_BOARD_2026_2027,
        previous: PREVIOUS_BOARD_2025_2026,
      };
    }

    const photoByOfficer = new Map<string, DbOfficerPhotoRow>(
      (typedPhotos || [])
        .filter((p): p is DbOfficerPhotoRow & { officer_id: string } => Boolean(p.officer_id))
        .map((p) => [p.officer_id, p])
    );

    const current: Officer[] = typedOfficers
      .filter((o) => o.is_current)
      .map((o) => {
        const ph = photoByOfficer.get(o.id);
        return {
          id: o.id,
          name: o.name,
          role: o.role,
          shortRole: o.short_role,
          initials: getInitials(o.name),
          mandate: o.mandate,
          media: ph
            ? { source: ph.source, path: ph.path, alt: ph.alt_text || `${o.name} — ${o.role}` }
            : { source: 'cloudinary', path: null, alt: `${o.name} — ${o.role}` },
        };
      });

    const previous: PreviousOfficer[] = typedOfficers
      .filter((o) => !o.is_current)
      .map((o) => ({ id: o.id, name: o.name, role: o.role, mandate: o.mandate }));

    return {
      current: current.length > 0 ? current : EXECUTIVE_BOARD_2026_2027,
      previous: previous.length > 0 ? previous : PREVIOUS_BOARD_2025_2026,
    };
  } catch {
    return FALLBACK_OFFICERS;
  }
      })(),
      QUERY_TIMEOUT_MS,
      FALLBACK_OFFICERS
    )
  )
);

const loadPublicGalleryPhotos = cache((): Promise<GalleryPhoto[]> =>
  withDevCache('public-gallery', () =>
    withTimeout(
      (async () => {
        const supabase = createPublicClient();
        if (!supabase) return GALLERY_PHOTOS;

  try {
    const { data: photos, error } = await supabase
      .from('photos')
      .select('id, source, path, alt_text, caption, section, category, taken_date')
      .in('section', ['about', 'activities', 'bootcamp', 'visits', 'gallery', 'event'])
      .order('taken_date', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false });

    const typedPhotos = photos as DbGalleryPhotoRow[] | null;

    if (error || !typedPhotos || typedPhotos.length === 0) {
      return GALLERY_PHOTOS;
    }

    return typedPhotos.map((p) => ({
      id: p.id,
      section: p.section || 'activities',
      category: p.category || 'events',
      caption: p.caption || p.alt_text || 'IEEE IAS INSAT',
      date: p.taken_date || '',
      media: {
        source: p.source,
        path: p.path,
        alt: p.alt_text || p.caption || 'IEEE IAS INSAT',
      },
    }));
  } catch {
    return GALLERY_PHOTOS;
  }
      })(),
      QUERY_TIMEOUT_MS,
      GALLERY_PHOTOS
    )
  )
);

export const getPublicGalleryPhotos = cache(async (): Promise<GalleryPhoto[]> =>
  (await loadPublicGalleryPhotos()).filter((photo) => !isHidden(photo.media?.path || ''))
);
