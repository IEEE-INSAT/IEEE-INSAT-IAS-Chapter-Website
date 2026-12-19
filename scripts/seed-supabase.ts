// One-time idempotent seed script for Supabase (runs ONLY when explicitly invoked by the user).
// Usage: node scripts/seed-supabase.ts

import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { ALL_EVENTS, GALLERY_PHOTOS } from '../src/lib/catalogData.ts';
import {
  EXECUTIVE_BOARD_2026_2027,
  PREVIOUS_BOARD_2025_2026,
} from '../src/lib/siteData.ts';

interface OfficerIdRow {
  id: string;
  name: string;
  is_current: boolean;
}

interface PhotoInsertRow {
  source: string;
  path: string;
  alt_text: string;
  caption: string;
  section: string;
  category: string;
  officer_id?: string | null;
  event_id?: string | null;
  taken_date?: string | null;
}

function loadEnvLocal(): void {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function sectionFromMediaPath(mediaPath = '', fallbackCategory = 'events'): string {
  if (mediaPath.includes('/about-us/')) return 'about';
  if (mediaPath.includes('/bootcamp/')) return 'bootcamp';
  if (mediaPath.includes('/industrial-visits/')) return 'visits';
  if (mediaPath.includes('/activities/')) return 'activities';
  if (fallbackCategory === 'industrial-visits') return 'visits';
  if (fallbackCategory === 'competitions') return 'bootcamp';
  return 'activities';
}

async function seed(): Promise<void> {
  console.log('Checking existing Supabase rows...');

  // 1. Seed Events (upsert by slug)
  const eventRows = ALL_EVENTS.map((ev, index) => ({
    slug: ev.id,
    title: ev.title,
    event_date: ev.date || null,
    category: ev.category || 'events',
    location: ev.location || '',
    description: ev.description || '',
    source_url: ev.sourceUrl || '',
    featured: index < 6,
  }));

  const { data: insertedEvents, error: evErr } = await supabase
    .from('events')
    .upsert(eventRows, { onConflict: 'slug' })
    .select('id, slug');

  if (evErr) throw evErr;
  const slugToId = new Map<string, string>(
    ((insertedEvents || []) as { id: string; slug: string }[]).map((r) => [r.slug, r.id])
  );
  console.log(`Upserted ${insertedEvents?.length || 0} events.`);

  // 2. Seed Officers (skip if already populated)
  const { count: officerCount } = await supabase
    .from('officers')
    .select('*', { count: 'exact', head: true });

  let currentOfficerIds: OfficerIdRow[] = [];
  if (!officerCount) {
    const currentRows = EXECUTIVE_BOARD_2026_2027.map((o, idx) => ({
      name: o.name,
      role: o.role,
      short_role: o.shortRole,
      mandate: '2026–2027',
      display_order: idx + 1,
      is_current: true,
    }));

    const prevRows = PREVIOUS_BOARD_2025_2026.map((o, idx) => ({
      name: o.name,
      role: o.role,
      short_role: o.role.split(' ')[0].toUpperCase(),
      mandate: '2025–2026',
      display_order: idx + 1,
      is_current: false,
    }));

    const { data: insertedOfficers, error: offErr } = await supabase
      .from('officers')
      .insert([...currentRows, ...prevRows])
      .select('id, name, is_current');

    if (offErr) throw offErr;
    const inserted = (insertedOfficers || []) as OfficerIdRow[];
    currentOfficerIds = inserted.filter((o) => o.is_current);
    console.log(`Inserted ${inserted.length} officers.`);
  } else {
    const { data: existingOfficers } = await supabase
      .from('officers')
      .select('id, name, is_current')
      .eq('is_current', true);
    currentOfficerIds = (existingOfficers || []) as OfficerIdRow[];
    console.log(`Officers table already has ${officerCount} rows — skipping insert.`);
  }

  // 3. Seed Photos metadata (skip if already populated)
  const { count: photoCount } = await supabase
    .from('photos')
    .select('*', { count: 'exact', head: true });

  if (!photoCount) {
    const photoRows: PhotoInsertRow[] = [];

    // Logos & brand assets (IAS, INSAT SB, Bootcamp logos & brand visuals)
    const brandAndLogoAssets: { path: string; caption: string; section: string }[] = [
      {
        path: '/images/logos/insat-sb-v2.webp',
        caption: 'IEEE INSAT Student Branch Logo (White)',
        section: 'logos',
      },
      {
        path: '/images/logos/ias-insat-white-v2.webp',
        caption: 'IEEE IAS INSAT Chapter Logo (White)',
        section: 'logos',
      },
      {
        path: '/images/logos/ias-insat-dark-v2.webp',
        caption: 'IEEE IAS INSAT Chapter Logo (Dark)',
        section: 'logos',
      },
      {
        path: '/images/logos/ias-insat-main.webp',
        caption: 'IEEE IAS INSAT Official Main Logo',
        section: 'logos',
      },
      {
        path: '/images/media/ias-logos/ias-logo_01.webp',
        caption: 'IEEE IAS Official Logo Variant 01',
        section: 'logos',
      },
      {
        path: '/images/media/ias-logos/ias-logo_02.webp',
        caption: 'IEEE IAS Official Logo Variant 02',
        section: 'logos',
      },
      {
        path: '/images/media/bootcamp/bootcamp-logo-bg.webp',
        caption: 'Industrial Bootcamp Brand Logo (Background)',
        section: 'logos',
      },
      {
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-logo-transparent.webp',
        caption: 'Bootcamp 5.0 Transparent Logo',
        section: 'logos',
      },
      {
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-logo-fond.webp',
        caption: 'Bootcamp 5.0 Emblem Background',
        section: 'logos',
      },
      {
        path: '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-logo.webp',
        caption: 'Bootcamp 5.0 Emblem',
        section: 'logos',
      },
      {
        path: '/images/media/ias-logos/ias-brand-photo_01.webp',
        caption: 'IEEE IAS INSAT Brand Photo 01',
        section: 'brand',
      },
      {
        path: '/images/media/ias-logos/ias-brand-photo_02.webp',
        caption: 'IEEE IAS INSAT Brand Photo 02',
        section: 'brand',
      },
    ];

    for (const asset of brandAndLogoAssets) {
      photoRows.push({
        source: 'local',
        path: asset.path,
        alt_text: asset.caption,
        caption: asset.caption,
        section: asset.section,
        category: asset.section,
      });
    }

    // Officer portraits
    for (const officer of EXECUTIVE_BOARD_2026_2027) {
      const dbOfficer = currentOfficerIds.find((o) => o.name === officer.name);
      if (officer.media?.path) {
        photoRows.push({
          source: officer.media.source || 'local',
          path: officer.media.path,
          alt_text: officer.media.alt || `${officer.name} — ${officer.role}`,
          caption: officer.name,
          section: 'officer',
          category: 'officers',
          officer_id: dbOfficer?.id || null,
        });
      }
    }

    // Event-linked photos (preserving exact tab section)
    const linkedPaths = new Set<string>();
    for (const ev of ALL_EVENTS) {
      const eventId = slugToId.get(ev.id) || null;
      for (const p of ev.photos || []) {
        if (linkedPaths.has(p)) continue;
        linkedPaths.add(p);
        photoRows.push({
          source: 'local',
          path: p,
          alt_text: `${ev.title} — IEEE IAS INSAT`,
          caption: ev.title,
          section: sectionFromMediaPath(p, ev.category),
          category: ev.category || 'events',
          taken_date: ev.date || null,
          event_id: eventId,
        });
      }
    }

    // Remaining curated tab photos not linked to a specific event
    for (const g of GALLERY_PHOTOS) {
      const gPath = g.media.path;
      if (!gPath) continue;
      if (linkedPaths.has(gPath)) continue;
      linkedPaths.add(gPath);
      photoRows.push({
        source: g.media.source || 'local',
        path: gPath,
        alt_text: g.media.alt || g.caption,
        caption: g.caption,
        section: g.section || sectionFromMediaPath(gPath, g.category),
        category: g.category || 'events',
        taken_date: g.date || null,
      });
    }

    const { error: phErr } = await supabase.from('photos').insert(photoRows);
    if (phErr) throw phErr;
    console.log(`Inserted ${photoRows.length} photo metadata rows.`);
  } else {
    console.log(`Photos table already has ${photoCount} rows — skipping insert.`);
  }

  console.log('Seed complete!');
}

seed().catch((err: unknown) => {
  console.error('Seed failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
