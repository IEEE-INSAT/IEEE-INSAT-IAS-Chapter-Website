// Generates reduced copies of the site photos before every build (`npm run build`
// runs this as "prebuild"). Pages show photos small (reels, badges, portraits) but
// were downloading the full-size files; src/lib/media.ts now points small slots to
// these copies and keeps the originals for the lightbox.
//
//   public/images/media/…/photo.webp → public/images/_thumbs/sm/media/…/photo.webp (560px)
//                                    → public/images/_thumbs/md/media/…/photo.webp (1100px)
//
// Incremental: a copy is only (re)made when missing or older than its source.
// If sharp is unavailable, the originals are copied instead so no image breaks.
import { promises as fs } from 'node:fs';
import path from 'node:path';

interface SharpPipeline {
  rotate(): SharpPipeline;
  resize(options: { width: number; withoutEnlargement?: boolean }): SharpPipeline;
  webp(options: { quality: number }): SharpPipeline;
  toFile(file: string): Promise<unknown>;
}
type SharpFn = (input: string) => SharpPipeline;

const ROOT = path.resolve('public/images');
const OUT = path.join(ROOT, '_thumbs');
const FOLDERS: readonly string[] = ['media', 'officers'];
const SIZES: Record<string, number> = { sm: 560, md: 1100 };
const EXT = /\.(webp|jpe?g|png)$/i;

let sharp: SharpFn | null = null;
try {
  const sharpPkg: string = 'sharp';
  const mod = (await import(sharpPkg)) as { default?: SharpFn };
  sharp = mod.default ?? null;
} catch {
  console.warn('[thumbs] sharp not available: copying originals instead');
}

async function* walk(dir: string): AsyncGenerator<string> {
  let entries: import('node:fs').Dirent[] = [];
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full);
    else if (EXT.test(e.name)) yield full;
  }
}

const mtime = async (file: string): Promise<number> => {
  try {
    return (await fs.stat(file)).mtimeMs;
  } catch {
    return 0;
  }
};

let made = 0;
let kept = 0;
for (const folder of FOLDERS) {
  for await (const src of walk(path.join(ROOT, folder))) {
    const rel = path.relative(ROOT, src).replace(EXT, '.webp');
    const srcTime = await mtime(src);
    for (const [name, width] of Object.entries(SIZES)) {
      const dest = path.join(OUT, name, rel);
      if ((await mtime(dest)) >= srcTime) {
        kept += 1;
        continue;
      }
      await fs.mkdir(path.dirname(dest), { recursive: true });
      if (sharp) {
        await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(dest);
      } else {
        await fs.copyFile(src, dest);
      }
      made += 1;
    }
  }
}
console.log(`[thumbs] ${made} made, ${kept} up to date`);
