'use client';

import { useEffect, useRef } from 'react';
import styles from './Screws.module.scss';

// Resting slot angles, one per corner, so the four heads never look copy-pasted.
// `k` varies the spring stiffness a little so the screws never move in lockstep.
const CORNERS = [
  { pos: 'tl', slot: 35, fx: 0, fy: 0, k: 1 },
  { pos: 'tr', slot: -20, fx: 1, fy: 0, k: 0.9 },
  { pos: 'bl', slot: 80, fx: 0, fy: 1, k: 1.08 },
  { pos: 'br', slot: 10, fx: 1, fy: 1, k: 0.95 },
];

// Slices of the threaded shank, stacked between the hole and the lifted head.
const THREADS = [1, 2, 3, 4, 5, 6, 7];

const clamp =(v, a, b) => Math.min(b, Math.max(a, v));

// Slightly under-damped spring (ζ ≈ 0.65): it settles with one small overshoot,
// the IAS damped sinusoid in miniature.
const STIFFNESS = 140;
const DAMPING = 15;

/**
 * Four corner screws that react to the pointer over their parent plate.
 * The plate tilts toward the pointer: the corner under the hand sinks and its
 * screw is driven tight, the far corners rise and their screws back out.
 *
 * Drop it as a DIRECT child of any `position: relative` element:
 *   <article className={styles.card}>
 *     <Screws />
 *     ...
 *   </article>
 *
 * Props:
 *   size   head diameter in px (default 8)
 *   inset  distance from the corners in px (default 10)
 *   head   'slot' | 'cross'
 *   tilt   max plate tilt in degrees (default 6, 0 = screws only)
 *   active force every screw out (e.g. for a selected card)
 */
export default function Screws({
  size = 8,
  inset = 10,
  head = 'slot',
  tilt = 6,
  active = false,
  tone = 'green', // 'green' on black surfaces, 'black' on green plates
  className = '',
}) {
  const rootRef = useRef(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const root = rootRef.current;
    const host = root?.parentElement;
    if (!host) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.querySelectorAll('[data-screw]').forEach((el) => el.style.setProperty('--amt', active ? 1 : 0));
      return undefined;
    }

    const screws = [...root.querySelectorAll('[data-screw]')];
    // springs: one "unscrew amount" per corner + the plate's two tilt angles
    const springs = [...CORNERS.map(() => ({ x: 0, v: 0, t: 0 })), { x: 0, v: 0, t: 0 }, { x: 0, v: 0, t: 0 }];
    const rx = springs[4];
    const ry = springs[5];
    let pointer = null; // {px, py} in 0..1 over the host, or null
    let raf = 0;
    let last = 0;

    const setTargets = () => {
      if (pointer) {
        const { px, py, w, h } = pointer;
        const diag = Math.hypot(w, h);
        CORNERS.forEach((c, i) => {
          const d = Math.hypot((px - c.fx) * w, (py - c.fy) * h) / diag;
          // nearest corner pressed slightly past seated (negative), farthest fully out
          springs[i].t = clamp(d * 1.25 - 0.22, -0.15, 1);
        });
        rx.t = -(py - 0.5) * 2 * tilt;
        ry.t = (px - 0.5) * 2 * tilt;
      } else {
        CORNERS.forEach((_, i) => {
          springs[i].t = activeRef.current ? 1 : 0;
        });
        rx.t = 0;
        ry.t = 0;
      }
    };

    const render = () => {
      screws.forEach((el, i) => el.style.setProperty('--amt', springs[i].x.toFixed(4)));
      if (tilt) {
        const still = Math.abs(rx.x) < 0.01 && Math.abs(ry.x) < 0.01 && !pointer;
        host.style.transform = still
          ? ''
          : `perspective(900px) rotateX(${rx.x.toFixed(3)}deg) rotateY(${ry.x.toFixed(3)}deg)`;
      }
    };

    const step = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
      last = now;
      let moving = false;
      springs.forEach((s, i) => {
        const k = STIFFNESS * (CORNERS[i]?.k ?? 1.2);
        const a = k * (s.t - s.x) - DAMPING * s.v;
        s.v += a * dt;
        s.x += s.v * dt;
        if (Math.abs(s.v) > 0.002 || Math.abs(s.t - s.x) > 0.002) moving = true;
        else {
          s.x = s.t;
          s.v = 0;
        }
      });
      render();
      raf = moving ? requestAnimationFrame(step) : 0;
    };

    const kick = () => {
      setTargets();
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = host.getBoundingClientRect();
      pointer = {
        px: clamp((e.clientX - r.left) / r.width, 0, 1),
        py: clamp((e.clientY - r.top) / r.height, 0, 1),
        w: r.width,
        h: r.height,
      };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    kick();
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
      host.style.transform = '';
    };
  }, [tilt, active]);

  return (
    <span
      ref={rootRef}
      className={`${styles.screws} ${tone === 'black' ? styles.black : ''} ${className}`}
      style={{ '--screw-size': `${size}px`, '--screw-inset': `${inset}px` }}
      aria-hidden="true"
    >
      {CORNERS.map(({ pos, slot }) => (
        <span key={pos} data-screw="" className={`${styles.screw} ${styles[pos]}`} style={{ '--slot': `${slot}deg` }}>
          <span className={styles.hole} />
          <span className={styles.shadow} />
          {THREADS.map((i) => (
            <span key={i} className={styles.thread} style={{ '--i': i / (THREADS.length + 1) }} />
          ))}
          <span className={styles.head}>
            <span className={styles.drive}>
              <span className={styles.slot} />
              {head === 'cross' && <span className={`${styles.slot} ${styles.cross}`} />}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}
