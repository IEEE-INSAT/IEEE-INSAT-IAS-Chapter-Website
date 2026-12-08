'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Cpu, Factory, ShieldCheck, Zap, type LucideIcon } from 'lucide-react';
import { TECHNICAL_DOMAINS } from '@/lib/siteData';
import IconPlate from '@/components/ui/IconPlate';
import Screws from '@/components/ui/Screws';
import styles from './InterestsLine.module.scss';

interface StationMeta {
  icon: LucideIcon;
  tags: string[];
}

interface ChainArt {
  outer: Path2D;
  inner: Path2D;
  outerFill: CanvasGradient;
  innerFill: CanvasGradient;
}

interface ChainGeo {
  axis: 'x' | 'y';
  centres: number[];
  cross: number;
  first: number;
  last: number;
  pitch: number;
  links: number;
  length: number;
  band: { x: number; y: number; w: number; h: number };
  w: number;
  h: number;
}

const STATION_META: Record<string, StationMeta> = {
  '01': { icon: Cpu, tags: ['IIoT', 'Automation', 'Computer Vision'] },
  '02': { icon: Factory, tags: ['Aspen HYSYS', 'CATIA', 'Production'] },
  '03': { icon: ShieldCheck, tags: ['ISO 9001', 'Lean Six Sigma', 'MS Project'] },
  '04': { icon: Zap, tags: ['Smart Grids', 'LabVIEW', 'Energy'] },
};

// ─── Roller chain & sprocket geometry (real proportions) ─────────────────────
const PITCH = 12; // chain pitch (px)
const TEETH = 15;
const TAU = (Math.PI * 2) / TEETH;
const R = PITCH / (2 * Math.sin(Math.PI / TEETH)); // pitch-circle radius ≈ 28.9px
const ROLLER = 0.31 * PITCH; // roller radius
const SEAT = ROLLER * 1.08; // tooth-gap seating radius
const RA = (PITCH * (0.6 + 1 / Math.tan(Math.PI / TEETH))) / 2; // tip radius (ANSI-style)
const WEB = R - SEAT - 3; // inner web disk radius
const BOSS = 0.36 * R;
const BORE = 0.14 * R;
const CRUISE = 22; // px/s when idle
const BOOST = 70; // px/s while a station is hovered

// Desktop: chain runs horizontally above the cards. Mobile: vertically on the left.
const AXIS_OFFSET = { x: 42, y: 40 }; // distance from the line's edge to the chain axis
const HANGER_END = { x: 92, y: 100 };

// Tooth profile sampled in polar form: round seats where the rollers sit, tapered
// flanks, flat tips. Gap 0 is at the top (-90°) when the sprocket is at rotation 0.
function sprocketProfile(): string {
  const samples = TEETH * 28;
  const theta0 = -Math.PI / 2;
  const edge = Math.asin(SEAT / R);
  const tipHalf = 0.11 * TAU;
  const slope = (RA - R) / (TAU / 2 - tipHalf - edge);
  const points: string[] = [];
  for (let i = 0; i < samples; i += 1) {
    const theta = (i / samples) * Math.PI * 2;
    const k = Math.round((theta - theta0) / TAU);
    const delta = theta - (theta0 + k * TAU);
    const ad = Math.abs(delta);
    let r: number;
    if (ad < edge) {
      const sd = R * Math.sin(delta);
      r = R * Math.cos(delta) - Math.sqrt(Math.max(0, SEAT * SEAT - sd * sd));
    } else {
      r = R + (ad - edge) * slope;
    }
    r = Math.min(RA, r);
    points.push(`${(r * Math.cos(theta)).toFixed(2)} ${(r * Math.sin(theta)).toFixed(2)}`);
  }
  return `M${points.join(' L')} Z`;
}

const SPROCKET = sprocketProfile();

// Side-view link plate ("dog-bone"), centred on the origin, pins at ±PITCH/2.
function platePath(lobe: number, waist: number): string {
  const h = PITCH / 2;
  return (
    `M${-h} ${-lobe} C${-h / 2} ${-lobe} ${-h / 3} ${-waist} 0 ${-waist} ` +
    `C${h / 3} ${-waist} ${h / 2} ${-lobe} ${h} ${-lobe} ` +
    `A${lobe} ${lobe} 0 0 1 ${h} ${lobe} ` +
    `C${h / 2} ${lobe} ${h / 3} ${waist} 0 ${waist} ` +
    `C${-h / 3} ${waist} ${-h / 2} ${lobe} ${-h} ${lobe} ` +
    `A${lobe} ${lobe} 0 0 1 ${-h} ${-lobe} Z`
  );
}

const OUTER_PLATE = platePath(0.42 * PITCH, 0.3 * PITCH);
const INNER_PLATE = platePath(0.37 * PITCH, 0.27 * PITCH);

// Canvas versions of the plate paths and their steel gradients, cached per context.
const ART = new WeakMap<CanvasRenderingContext2D, ChainArt>();
function chainArt(ctx: CanvasRenderingContext2D): ChainArt {
  let art = ART.get(ctx);
  if (art) return art;
  const outerLobe = 0.42 * PITCH;
  const innerLobe = 0.37 * PITCH;
  const outerFill = ctx.createLinearGradient(0, -outerLobe, 0, outerLobe);
  outerFill.addColorStop(0, '#8a9690');
  outerFill.addColorStop(0.5, '#5f6b66');
  outerFill.addColorStop(1, '#3a4440');
  const innerFill = ctx.createLinearGradient(0, -innerLobe, 0, innerLobe);
  innerFill.addColorStop(0, '#4b5651');
  innerFill.addColorStop(1, '#262e2a');
  art = {
    outer: new Path2D(OUTER_PLATE),
    inner: new Path2D(INNER_PLATE),
    outerFill,
    innerFill,
  };
  ART.set(ctx, art);
  return art;
}

// Point on the closed loop (top run → right wrap → bottom run → left wrap), in screen space.
function loopPoint(geo: ChainGeo, s: number): [number, number] {
  const { first, last, cross: c, axis } = geo;
  const D = last - first;
  const arc = Math.PI * R;
  const L = 2 * D + 2 * arc;
  let t = ((s % L) + L) % L;
  let u: number;
  let v: number;
  if (t < D) {
    u = first + t;
    v = c - R;
  } else if ((t -= D) < arc) {
    const a = -Math.PI / 2 + t / R;
    u = last + R * Math.cos(a);
    v = c + R * Math.sin(a);
  } else if ((t -= arc) < D) {
    u = last - t;
    v = c + R;
  } else {
    t -= D;
    const a = Math.PI / 2 + t / R;
    u = first + R * Math.cos(a);
    v = c + R * Math.sin(a);
  }
  return axis === 'x' ? [u, v] : [2 * c - v, u];
}

// Small IAS damped sinusoid drawn along the top of a card on hover.
const CARD_WAVE =
  'M0 6 H40 C46 6 48 0.8 53 0.8 C58 0.8 59 6 62 6 C65 6 66.5 10.6 70 10.6 C73.4 10.6 74.4 6 76.5 6 C78 6 79 3.6 81 3.6 C82.8 3.6 83.4 6 85 6 H300';

export default function InterestsLine() {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const stationRefs = useRef<(HTMLLIElement | null)[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sprocketRefs = useRef<(HTMLDivElement | null)[]>([]);
  const inView = useInView(lineRef, { once: true, amount: 0.3 });
  const onScreen = useInView(lineRef, { amount: 0 });
  const reduce = useReducedMotion();
  const [geo, setGeo] = useState<ChainGeo | null>(null);
  const [hovered, setHovered] = useState(-1);

  const distance = useRef(0);
  const target = useMotionValue(0);
  const speed = useSpring(target, { stiffness: 40, damping: 14 });

  // Measure station positions → sprocket centres along the chain axis.
  const measure = useCallback(() => {
    const line = lineRef.current;
    if (!line) return;
    const box = line.getBoundingClientRect();
    const axis: 'x' | 'y' = window.matchMedia('(min-width: 1024px)').matches ? 'x' : 'y';
    const centres = stationRefs.current
      .filter((el): el is HTMLLIElement => Boolean(el))
      .map((el) => {
        const r = el.getBoundingClientRect();
        return axis === 'x' ? r.left - box.left + r.width / 2 : r.top - box.top + 52;
      });
    if (centres.length < 2) return;
    const cross = AXIS_OFFSET[axis === 'x' ? 'y' : 'x'];
    const first = centres[0];
    const last = centres[centres.length - 1];
    const length = 2 * (last - first) + 2 * Math.PI * R;
    const links = 2 * Math.round(length / (2 * PITCH)); // even: outer/inner plates alternate
    const pitch = length / links; // tile the loop exactly
    // Canvas only covers the band the chain runs in (smaller surface to redraw).
    const m = RA + 4;
    const band =
      axis === 'x'
        ? { x: first - m, y: cross - m, w: last - first + 2 * m, h: 2 * m }
        : { x: cross - m, y: first - m, w: 2 * m, h: last - first + 2 * m };
    setGeo({
      axis,
      centres,
      cross,
      first,
      last,
      pitch,
      links,
      length,
      band,
      w: box.width,
      h: box.height,
    });
  }, []);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (lineRef.current) observer.observe(lineRef.current);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (reduce) return;
    target.set(inView ? (hovered >= 0 ? BOOST : CRUISE) : 0);
  }, [inView, hovered, reduce, target]);

  // Draw the chain for a displacement S on the canvas, and turn each sprocket layer.
  const layout = useCallback(
    (S: number) => {
      if (!geo) return;
      const { pitch, links, band } = geo;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const W = Math.round(band.w * dpr);
        const H = Math.round(band.h * dpr);
        if (canvas.width !== W || canvas.height !== H) {
          canvas.width = W;
          canvas.height = H;
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const pts: [number, number][] = new Array(links + 1);
        for (let j = 0; j <= links; j += 1) pts[j] = loopPoint(geo, S + j * pitch);
        const art = chainArt(ctx);
        // inner plates, then outer plates on top, then pin heads
        for (const outer of [false, true]) {
          const plate = outer ? art.outer : art.inner;
          const fill = outer ? art.outerFill : art.innerFill;
          for (let j = outer ? 0 : 1; j < links; j += 2) {
            const [x1, y1] = pts[j];
            const [x2, y2] = pts[j + 1];
            const a = Math.atan2(y2 - y1, x2 - x1);
            const cos = Math.cos(a) * dpr;
            const sin = Math.sin(a) * dpr;
            ctx.setTransform(
              cos,
              sin,
              -sin,
              cos,
              ((x1 + x2) / 2 - band.x) * dpr,
              ((y1 + y2) / 2 - band.y) * dpr,
            );
            ctx.fillStyle = fill;
            ctx.fill(plate);
            ctx.lineWidth = 0.6;
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
            ctx.stroke(plate);
          }
        }
        for (let j = 0; j < links; j += 1) {
          const [x, y] = pts[j];
          ctx.setTransform(dpr, 0, 0, dpr, (x - band.x) * dpr, (y - band.y) * dpr);
          ctx.beginPath();
          ctx.arc(0, 0, ROLLER * 0.62, 0, Math.PI * 2);
          ctx.fillStyle = '#c9d3ce';
          ctx.fill();
          ctx.lineWidth = 0.6;
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.6)';
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-0.4, -0.4, ROLLER * 0.25, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
          ctx.fill();
        }
      }
      // Exactly one tooth per pitch of chain travel
      geo.centres.forEach((c, i) => {
        const el = sprocketRefs.current[i];
        if (!el) return;
        const contact = c - geo.first;
        const deg = (((S - contact) / pitch) * 360) / TEETH;
        el.style.transform = `rotate(${deg.toFixed(2)}deg)`;
      });
    },
    [geo],
  );

  useLayoutEffect(() => {
    layout(distance.current);
  }, [layout]);

  // One clock drives the chain and every sprocket while on screen and moving.
  useEffect(() => {
    if (!geo || !onScreen) return undefined;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const delta = Math.min(64, now - last);
      last = now;
      const v = speed.get();
      if (Math.abs(v) >= 0.01) {
        distance.current = (distance.current + (v * delta) / 1000) % geo.length;
        layout(distance.current);
      }
      raf =
        Math.abs(v) >= 0.01 || Math.abs(target.get()) >= 0.01
          ? requestAnimationFrame(tick)
          : 0;
    };
    const start = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    start();
    const unsubscribe = target.on('change', start);
    return () => {
      cancelAnimationFrame(raf);
      unsubscribe();
    };
  }, [geo, onScreen, layout, speed, target]);

  return (
    <div ref={lineRef} className={styles.line}>
      {geo && (
        <>
          {/* Static: hangers from each sprocket hub to its station */}
          <svg className={styles.drive} width={geo.w} height={geo.h} aria-hidden="true">
            {geo.centres.map((c, i) => {
              const hubX = geo.axis === 'x' ? c : geo.cross;
              const hubY = geo.axis === 'x' ? geo.cross : c;
              const endX = geo.axis === 'x' ? c : HANGER_END.x;
              const endY = geo.axis === 'x' ? HANGER_END.y : c;
              return (
                <line
                  key={`h-${i}`}
                  x1={hubX}
                  y1={hubY}
                  x2={endX}
                  y2={endY}
                  className={`${styles.hanger} ${hovered === i ? styles.hangerOn : ''}`}
                />
              );
            })}
          </svg>

          {/* Sprockets: one layer each; only the inner .spin layer rotates. */}
          {geo.centres.map((c, i) => {
            const cx = geo.axis === 'x' ? c : geo.cross;
            const cy = geo.axis === 'x' ? geo.cross : c;
            const size = 2 * (RA + 2);
            const vb = `${-size / 2} ${-size / 2} ${size} ${size}`;
            return (
              <div
                key={`s-${i}`}
                className={`${styles.sprocket} ${hovered === i ? styles.sprocketOn : ''}`}
                style={{ left: cx - size / 2, top: cy - size / 2, width: size, height: size }}
                aria-hidden="true"
              >
                <div
                  className={styles.spin}
                  ref={(el) => {
                    sprocketRefs.current[i] = el;
                  }}
                >
                  <svg viewBox={vb} width={size} height={size}>
                    <defs>
                      <radialGradient id={`il-ring-${i}`} cx="50%" cy="50%" r="50%">
                        <stop offset="70%" stopColor="#59655f" />
                        <stop offset="88%" stopColor="#7d8983" />
                        <stop offset="100%" stopColor="#4a5550" />
                      </radialGradient>
                      <radialGradient id={`il-web-${i}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#3c4641" />
                        <stop offset="100%" stopColor="#262e2a" />
                      </radialGradient>
                      <radialGradient id={`il-boss-${i}`} cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#8f9b95" />
                        <stop offset="100%" stopColor="#5b6661" />
                      </radialGradient>
                    </defs>
                    <path d={SPROCKET} fill={`url(#il-ring-${i})`} className={styles.teeth} />
                    <circle r={WEB + 1.2} className={styles.chamfer} />
                    <circle r={WEB} fill={`url(#il-web-${i})`} />
                    {[0.55, 0.72, 0.86].map((k) => (
                      <circle key={k} r={WEB * k} className={styles.turning} />
                    ))}
                    {[0, 1, 2, 3, 4].map((k) => {
                      const a = (k / 5) * Math.PI * 2;
                      return (
                        <circle
                          key={k}
                          cx={(WEB * 0.66 * Math.cos(a)).toFixed(2)}
                          cy={(WEB * 0.66 * Math.sin(a)).toFixed(2)}
                          r={(WEB * 0.17).toFixed(2)}
                          className={styles.hole}
                        />
                      );
                    })}
                    <circle r={BOSS} fill={`url(#il-boss-${i})`} className={styles.boss} />
                    <circle r={BORE} className={styles.bore} />
                    <rect x={-1.5} y={-BORE - 2.2} width={3} height={2.6} className={styles.bore} />
                    <circle cx={BOSS * 0.66} cy={0} r={1.5} className={styles.setScrew} />
                  </svg>
                </div>
                {/* static light over the round parts + hover ring (do not rotate) */}
                <svg viewBox={vb} width={size} height={size} className={styles.sprocketStatic}>
                  <defs>
                    <linearGradient id={`il-light-${i}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                      <stop offset="45%" stopColor="rgba(255,255,255,0)" />
                      <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
                    </linearGradient>
                  </defs>
                  <circle r={WEB} fill={`url(#il-light-${i})`} />
                  <circle r={BOSS + 1.6} className={styles.hubRing} />
                </svg>
              </div>
            );
          })}

          {/* Roller chain, redrawn on one canvas */}
          <canvas
            ref={canvasRef}
            className={styles.chain}
            style={{ left: geo.band.x, top: geo.band.y, width: geo.band.w, height: geo.band.h }}
            aria-hidden="true"
          />
        </>
      )}

      <ol className={styles.stations}>
        {TECHNICAL_DOMAINS.map((domain, index) => {
          const meta = STATION_META[domain.code] || { icon: Cpu, tags: [] };
          const Icon = meta.icon;
          return (
            <motion.li
              key={domain.code}
              ref={(el) => {
                stationRefs.current[index] = el;
              }}
              className={styles.station}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
                delay: reduce ? 0 : 0.15 + index * 0.12,
              }}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(-1)}
              onFocus={() => setHovered(index)}
              onBlur={() => setHovered(-1)}
            >
              <article className={styles.card} tabIndex={0}>
                {/* Corner screws: the card tilts toward the pointer, far screws back out. */}
                <Screws tilt={5} />
                <svg
                  className={styles.cardWave}
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d={CARD_WAVE} pathLength="1" />
                </svg>
                <div className={styles.cardTop}>
                  <IconPlate icon={Icon} size={70} iconSize={30} className={styles.iconBox} />
                </div>
                <h3 className={styles.title}>{domain.title}</h3>
                <p className={styles.desc}>{domain.description}</p>
                <ul className={styles.tags}>
                  {meta.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
