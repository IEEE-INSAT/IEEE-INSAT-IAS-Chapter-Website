import type { MediaAsset } from '@/types/site';

// Hybrid image URL resolver supporting both local /public assets and Cloudinary.
// Strictly enforces 2 Cloudinary sizes (400px for cards/thumbs, 1600px for Lightbox).

const ALLOWED_SIZES: readonly number[] = [400, 1600];

// Local photos: reduced copies made at build time by scripts/make-thumbs.mjs.
// Up to 600px → "sm" (560px wide), up to 1200px → "md" (1100px), above → original.
const THUMB_FOLDERS = /^\/images\/(media|officers)\//;

export function localSized(path: string, size = 1600): string {
  if (!path || size >= 1600 || !THUMB_FOLDERS.test(path)) return path;
  const tier = size <= 600 ? 'sm' : 'md';
  return `/images/_thumbs/${tier}/${path.slice('/images/'.length).replace(/\.(webp|jpe?g|png)$/i, '.webp')}`;
}

// IEEE vTools page of an event (events.vtools.ieee.org), or '' when it has none.
// Some records hold several links ("url1; url2"): the first vTools one is used.
export function vtoolsUrl(event?: { sourceUrl?: string | null } | null): string {
  const links = String(event?.sourceUrl || '').split(/[;,\s]+/);
  return links.find((url) => /^https:\/\/events\.vtools\.ieee\.org\/m\/\d+/.test(url)) || '';
}

export function resolveImageUrl(
  media?: Partial<MediaAsset> | null,
  size = 400
): string | null {
  if (!media || !media.path) return null;

  if (media.source === 'local') {
    const path = media.path.startsWith('/') ? media.path : `/${media.path}`;
    return localSized(path, size);
  }

  if (media.source === 'cloudinary') {
    if (media.path.startsWith('http://') || media.path.startsWith('https://')) {
      return media.path;
    }
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    if (!cloudName) return null;

    const safeSize = ALLOWED_SIZES.includes(size) ? size : 400;
    const cleanPath = media.path.replace(/^\/+/, '');
    return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_${safeSize}/${cleanPath}`;
  }

  return null;
}
