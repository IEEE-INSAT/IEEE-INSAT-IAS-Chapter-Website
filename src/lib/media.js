// Hybrid image URL resolver supporting both local /public assets and Cloudinary.
// Strictly enforces 2 Cloudinary sizes (400px for cards/thumbs, 1600px for Lightbox).

const ALLOWED_SIZES = [400, 1600];

export function resolveImageUrl(media, size = 400) {
  if (!media || !media.path) return null;

  if (media.source === 'local') {
    return media.path.startsWith('/') ? media.path : `/${media.path}`;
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
