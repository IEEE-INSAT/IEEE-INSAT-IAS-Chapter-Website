import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { createPublicClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

function isAuthorized(request) {
  const secret = process.env.CRON_SECRET;
  // Fail closed: without a configured secret the endpoint is never callable.
  if (!secret) return false;
  const given = Buffer.from(request.headers.get('authorization') || '');
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function GET(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createPublicClient();
  if (!supabase) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  // Lightweight read-only ping so the Supabase free tier never pauses after 7 days
  const { error } = await supabase.from('events').select('id').limit(1);

  return NextResponse.json({ ok: !error, pingedAt: new Date().toISOString() });
}
