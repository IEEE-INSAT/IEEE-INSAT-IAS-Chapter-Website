'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSVars } from '@/types/site';
import styles from './HeroScope.module.scss';

interface WaveDef {
  name: string;
  f: (t: number) => number;
}

interface ChannelDef {
  id: string;
  color: string;
  glow: string;
  band: [number, number];
}

interface ChannelReading {
  wave: WaveDef;
  freq: string;
  vpp: string;
}

// ─── Waveform library ───────────────────────────────────────────────────────
// Each wave maps t ∈ [0, 1] (screen width) to y ∈ [-1, 1].
const TAU = Math.PI * 2;
const frac = (x: number): number => x - Math.floor(x);

const WAVES: WaveDef[] = [
  {
    name: 'IAS',
    // the chapter's damped sinusoid: flat, big peak, trough, small peak, flat
    f: (t) => {
      const u = (t - 0.18) / 0.62;
      if (u < 0 || u > 1) return 0;
      return Math.exp(-2.6 * u) * Math.sin(u * TAU * 1.5) * 1.05;
    },
  },
  { name: 'SINE', f: (t) => Math.sin(t * TAU * 2) * 0.85 },
  {
    name: 'SQUARE',
    f: (t) => {
      // slightly rounded edges, like a real probe
      const s = Math.sin(t * TAU * 2.5);
      return Math.tanh(s * 9) * 0.75;
    },
  },
  { name: 'TRIANGLE', f: (t) => (2 / Math.PI) * Math.asin(Math.sin(t * TAU * 2.5)) * 0.8 },
  { name: 'SAWTOOTH', f: (t) => (frac(t * 3) * 2 - 1) * 0.75 },
  { name: 'PWM 30%', f: (t) => (frac(t * 4) < 0.3 ? 0.7 : -0.7) },
  { name: 'PWM 70%', f: (t) => (frac(t * 4) < 0.7 ? 0.7 : -0.7) },
  { name: 'DAMPED', f: (t) => Math.exp(-3.2 * t) * Math.sin(t * TAU * 6) * 0.95 },
  {
    name: 'STEP RESP.',
    // under-damped 2nd-order step response (overshoot, then settles)
    f: (t) => {
      if (t < 0.12) return -0.75;
      const u = (t - 0.12) * 14;
      const z = 0.25;
      const wd = Math.sqrt(1 - z * z);
      const y = 1 - (Math.exp(-z * u) / wd) * Math.sin(wd * u + Math.acos(z));
      return -0.75 + y * 1.15;
    },
  },
  {
    name: 'RC CHARGE',
    f: (t) => {
      const p = frac(t * 2);
      return p < 0.5
        ? (1 - Math.exp(-p * 12)) * 1.5 - 0.75
        : Math.exp(-(p - 0.5) * 12) * 1.5 - 0.75;
    },
  },
  {
    name: 'HARMONICS',
    // motor current with 3rd and 5th harmonics
    f: (t) =>
      (Math.sin(t * TAU * 2) + 0.28 * Math.sin(t * TAU * 6) + 0.14 * Math.sin(t * TAU * 10)) * 0.7,
  },
  { name: 'AM', f: (t) => Math.sin(t * TAU * 16) * (0.45 + 0.4 * Math.sin(t * TAU * 1.5)) },
  { name: 'CHIRP', f: (t) => Math.sin(TAU * (1.5 * t + 5 * t * t)) * 0.8 },
  { name: 'FULL-WAVE', f: (t) => Math.abs(Math.sin(t * TAU * 2)) * 1.4 - 0.7 },
  { name: 'HALF-WAVE', f: (t) => Math.max(0, Math.sin(t * TAU * 2.5)) * 1.4 - 0.55 },
  { name: 'BEAT', f: (t) => (Math.sin(t * TAU * 9) + Math.sin(t * TAU * 10.5)) * 0.42 },
  { name: 'PULSE', f: (t) => (frac(t * 3) < 0.08 ? 0.8 : -0.55) },
];

// One green channel; every sweep shows a different waveform.
const CHANNELS: ChannelDef[] = [
  { id: 'CH1', color: '#5dffa8', glow: 'rgba(93, 255, 168, 0.22)', band: [0, 0.78] },
];

const FREQS = ['50 Hz', '60 Hz', '400 Hz', '1 kHz', '2.4 kHz', '120 Hz', '10 kHz'];
const SWEEP = 2300; // ms for the beam to cross the screen
const HOLD = 900; // ms the full trace stays before the next sweep
const SAMPLES = 220;

function pick<T>(arr: readonly T[], not?: T): T {
  let v: T;
  do v = arr[Math.floor(Math.random() * arr.length)];
  while (arr.length > 1 && v === not);
  return v;
}

function newSet(prev?: ChannelReading[]): ChannelReading[] {
  return CHANNELS.map((_, i) => {
    // never the same waveform twice in a row (the IAS signature included in the draw)
    const wave = pick(WAVES, prev?.[i]?.wave);
    return {
      wave,
      freq: pick(FREQS),
      vpp: (Math.random() * 3 + 0.8).toFixed(1),
    };
  });
}

/**
 * Hero oscilloscope: one green channel. Each sweep draws a different waveform, picked
 * at random from a small library (never the same twice in a row), on a clean screen.
 * One canvas, drawn only while visible (~30 fps); static frame under reduced motion.
 */
export default function HeroScope() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // deterministic first frame (same on server and client), random afterwards
  const [current, setCurrent] = useState<ChannelReading[]>(() =>
    CHANNELS.map(() => ({ wave: WAVES[0], freq: '50 Hz', vpp: '2.0' })),
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let last = 0;
    let start = performance.now();
    let cur = current;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const yOf = (ch: ChannelDef, wave: WaveDef, t: number): number => {
      const [mid, amp] = ch.band;
      return h / 2 + (mid - wave.f(t) * amp) * (h / 2);
    };

    const trace = (
      ch: ChannelDef,
      wave: WaveDef,
      from: number,
      to: number,
      alpha: number,
    ) => {
      if (to <= from) return;
      const n0 = Math.floor(from * SAMPLES);
      const n1 = Math.ceil(to * SAMPLES);
      ctx.beginPath();
      for (let i = n0; i <= n1; i += 1) {
        const t = Math.min(i / SAMPLES, to);
        const x = t * w;
        const y = yOf(ch, wave, t);
        if (i === n0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = ch.glow;
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = ch.color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const draw = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - last < 32) {
        raf = requestAnimationFrame(draw); // ~30 fps is plenty for a scope
        return;
      }
      last = now;
      const elapsed = now - start;
      const p = reduce ? 1 : Math.min(1, elapsed / SWEEP);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      CHANNELS.forEach((ch, i) => {
        trace(ch, cur[i].wave, 0, p, 1);
        if (p < 1) {
          // beam head
          const y = yOf(ch, cur[i].wave, p);
          ctx.beginPath();
          ctx.arc(p * w, y, 2.6, 0, TAU);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      });
      if (!reduce && elapsed >= SWEEP + HOLD) {
        cur = newSet(cur);
        start = now;
        setCurrent(cur);
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) raf = requestAnimationFrame(draw);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        start = performance.now() - Math.min(SWEEP, performance.now() - start);
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(canvas);
    const onVis = () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
    // the loop owns its own copy of the channel set; React state only feeds the labels
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.scope}>
      <div className={styles.head}>
        <span className={styles.led} />
        <span className={styles.model}>IAS · DSO-1</span>
        <span className={styles.run}>RUN</span>
      </div>
      <ul className={styles.legend}>
        {CHANNELS.map((ch, i) => (
          <li key={ch.id} style={{ '--c': ch.color } as CSSVars}>
            <span className={styles.chip}>{ch.id}</span>
            <span className={styles.waveName}>{current[i].wave.name}</span>
          </li>
        ))}
      </ul>
      <div className={styles.screen}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
      <ul className={styles.meas}>
        {CHANNELS.map((ch, i) => (
          <li key={ch.id} style={{ '--c': ch.color } as CSSVars}>
            <span>{current[i].freq}</span>
            <span>{current[i].vpp} Vpp</span>
          </li>
        ))}
        <li className={styles.timebase}>
          <span>2 ms/div</span>
        </li>
      </ul>
    </div>
  );
}
