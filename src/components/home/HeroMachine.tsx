'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import HeroScope from './HeroScope';
import styles from './HeroMachine.module.scss';

// ─── Gear geometry ───────────────────────────────────────────────────────────
// Standard spur-gear proportions: pitch radius = z·m/2, addendum = m, dedendum = 1.25m.
const MODULE = 10;

interface GearOptions {
  boreRatio?: number;
  holes?: number;
  holeRatio?: number;
}

interface GearGeometry {
  d: string;
  rp: number;
  ra: number;
}

interface GearSpec {
  key: string;
  teeth: number;
  cx: number;
  cy: number;
  rot: number;
  geo: GearGeometry;
  dir: 1 | -1;
  period: number;
  tone: 'main' | 'idler' | 'driven';
}

function gearPath(
  teeth: number,
  { boreRatio = 0.16, holes = 0, holeRatio = 0.5 }: GearOptions = {},
): GearGeometry {
  const rp = (teeth * MODULE) / 2;
  const ra = rp + MODULE;
  const rr = rp - 1.25 * MODULE;
  const pitch = (Math.PI * 2) / teeth;
  const pt = (r: number, a: number) =>
    `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;

  let d = '';
  for (let i = 0; i < teeth; i += 1) {
    const a = i * pitch; // tooth centred on angle a
    d += `${i === 0 ? 'M' : 'L'}${pt(rr, a - 0.27 * pitch)} `;
    d += `L${pt(ra, a - 0.13 * pitch)} `;
    d += `A${ra} ${ra} 0 0 1 ${pt(ra, a + 0.13 * pitch)} `;
    d += `L${pt(rr, a + 0.27 * pitch)} `;
    d += `A${rr} ${rr} 0 0 1 ${pt(rr, a + 0.73 * pitch)} `;
  }
  d += 'Z ';

  // Bore + lightening holes as even-odd cut-outs.
  const circle = (cx: number, cy: number, r: number) =>
    `M${(cx + r).toFixed(2)} ${cy.toFixed(2)} A${r} ${r} 0 1 0 ${(cx - r).toFixed(2)} ${cy.toFixed(2)} A${r} ${r} 0 1 0 ${(cx + r).toFixed(2)} ${cy.toFixed(2)} Z `;
  d += circle(0, 0, rp * boreRatio);
  for (let h = 0; h < holes; h += 1) {
    const a = (h / holes) * Math.PI * 2 + Math.PI / holes;
    const rc = rp * holeRatio;
    d += circle(rc * Math.cos(a), rc * Math.sin(a), rp * 0.17);
  }
  return { d, rp, ra };
}

// Mesh phase: rotation that puts a gap of the driven gear in front of a tooth of the driver.
// θ is the angle (deg) from driver centre to driven centre; driverRot is the driver's rotation.
function meshRotation(
  theta: number,
  driverTeeth: number,
  drivenTeeth: number,
  driverRot: number,
): number {
  return theta + 180 - 180 / drivenTeeth + ((theta - driverRot) * driverTeeth) / drivenTeeth;
}

const BASE_PERIOD = 48; // seconds for one turn of the main gear

const A = { teeth: 26, cx: 236, cy: 336 };
const bTheta = -36;
const bTeeth = 14;
const cTheta = 42;
const cTeeth = 18;

const gearA = gearPath(A.teeth, { holes: 6, holeRatio: 0.52 });
const gearB = gearPath(bTeeth, { boreRatio: 0.22 });
const gearC = gearPath(cTeeth, { holes: 4, holeRatio: 0.5, boreRatio: 0.2 });

const distAB = gearA.rp + gearB.rp;
const B = {
  teeth: bTeeth,
  theta: bTheta,
  cx: A.cx + distAB * Math.cos((bTheta * Math.PI) / 180),
  cy: A.cy + distAB * Math.sin((bTheta * Math.PI) / 180),
  rot: meshRotation(bTheta, A.teeth, bTeeth, 0),
};

const distBC = gearB.rp + gearC.rp;
const C = {
  teeth: cTeeth,
  theta: cTheta,
  cx: B.cx + distBC * Math.cos((cTheta * Math.PI) / 180),
  cy: B.cy + distBC * Math.sin((cTheta * Math.PI) / 180),
  rot: meshRotation(cTheta, B.teeth, cTeeth, B.rot),
};

const GEARS: GearSpec[] = [
  { key: 'a', ...A, rot: 0, geo: gearA, dir: 1, period: BASE_PERIOD, tone: 'main' },
  {
    key: 'b',
    teeth: B.teeth,
    cx: B.cx,
    cy: B.cy,
    rot: B.rot,
    geo: gearB,
    dir: -1,
    period: (BASE_PERIOD * B.teeth) / A.teeth,
    tone: 'idler',
  },
  {
    key: 'c',
    teeth: C.teeth,
    cx: C.cx,
    cy: C.cy,
    rot: C.rot,
    geo: gearC,
    dir: 1,
    period: (BASE_PERIOD * C.teeth) / A.teeth,
    tone: 'driven',
  },
];

export default function HeroMachine() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), spring);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), spring);

  useEffect(() => {
    if (reduce) return undefined;
    const fine = window.matchMedia('(pointer: fine)');
    if (!fine.matches) return undefined;
    const onMove = (event: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      px.set(Math.max(-0.5, Math.min(0.5, (event.clientX - r.left) / r.width - 0.5)));
      py.set(Math.max(-0.5, Math.min(0.5, (event.clientY - r.top) / r.height - 0.5)));
    };
    const onLeave = () => {
      px.set(0);
      py.set(0);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [px, py, reduce]);

  return (
    <div ref={ref} className={styles.stage} aria-hidden="true">
      <motion.div
        className={styles.rig}
        style={reduce ? undefined : { rotateX: rotX, rotateY: rotY }}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        {/* Layer 1 (back): blueprint sheet with dimension lines */}
        <svg className={`${styles.layer} ${styles.sheet}`} viewBox="0 0 660 620" fill="none">
          <defs>
            <pattern id="hm-grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M22 0 H0 V22" fill="none" stroke="rgba(0,150,77,0.09)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="10" y="10" width="640" height="600" rx="14" fill="url(#hm-grid)" />
          <rect x="10" y="10" width="640" height="600" rx="14" stroke="rgba(255,255,255,0.07)" />

          {/* centre lines through each gear */}
          {GEARS.map((g) => (
            <g
              key={`cl-${g.key}`}
              stroke="rgba(0,150,77,0.35)"
              strokeWidth="0.8"
              strokeDasharray="14 4 2 4"
            >
              <line x1={g.cx - g.geo.ra - 18} y1={g.cy} x2={g.cx + g.geo.ra + 18} y2={g.cy} />
              <line x1={g.cx} y1={g.cy - g.geo.ra - 18} x2={g.cx} y2={g.cy + g.geo.ra + 18} />
            </g>
          ))}

          {/* Ø dimension on main gear */}
          <g className={styles.dim}>
            <line
              x1={A.cx - gearA.ra}
              y1={A.cy + gearA.ra + 34}
              x2={A.cx + gearA.ra}
              y2={A.cy + gearA.ra + 34}
            />
            <line
              x1={A.cx - gearA.ra}
              y1={A.cy + gearA.ra + 26}
              x2={A.cx - gearA.ra}
              y2={A.cy + gearA.ra + 42}
            />
            <line
              x1={A.cx + gearA.ra}
              y1={A.cy + gearA.ra + 26}
              x2={A.cx + gearA.ra}
              y2={A.cy + gearA.ra + 42}
            />
            <text x={A.cx} y={A.cy + gearA.ra + 28} textAnchor="middle">
              Ø {Math.round(gearA.ra * 2)} · Z{A.teeth}
            </text>
          </g>

          {/* centre distance B–C */}
          <g className={styles.dim}>
            <line x1={B.cx} y1={B.cy} x2={C.cx} y2={C.cy} strokeDasharray="3 3" />
            <text x={(B.cx + C.cx) / 2 + 14} y={(B.cy + C.cy) / 2 - 6}>
              a = {Math.round(gearB.rp + gearC.rp)}
            </text>
          </g>
        </svg>

        {/* Layer 2 (middle): the meshing gears */}
        <svg className={`${styles.layer} ${styles.gears}`} viewBox="0 0 660 620" fill="none">
          <defs>
            <linearGradient id="hm-steel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#24342c" />
              <stop offset="45%" stopColor="#141d19" />
              <stop offset="100%" stopColor="#0b110e" />
            </linearGradient>
            <linearGradient id="hm-green" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0fb562" />
              <stop offset="50%" stopColor="#00964d" />
              <stop offset="100%" stopColor="#005e30" />
            </linearGradient>
          </defs>

          {GEARS.map((g) => (
            <g
              key={g.key}
              transform={`translate(${g.cx.toFixed(2)} ${g.cy.toFixed(2)}) rotate(${g.rot.toFixed(3)})`}
            >
              <g
                className={styles.spin}
                style={{
                  animationDuration: `${g.period.toFixed(3)}s`,
                  animationDirection: g.dir === 1 ? 'normal' : 'reverse',
                }}
              >
                <path
                  d={g.geo.d}
                  fillRule="evenodd"
                  fill={g.tone === 'idler' ? 'url(#hm-green)' : 'url(#hm-steel)'}
                  stroke={g.tone === 'idler' ? 'rgba(160,255,200,0.45)' : 'rgba(0,150,77,0.55)'}
                  strokeWidth="1.2"
                />
                <circle r={g.geo.rp} stroke="rgba(255,255,255,0.07)" strokeDasharray="2 5" />
                {/* keyway mark so rotation is readable */}
                <rect
                  x={g.geo.rp * 0.2}
                  y="-2"
                  width={g.geo.rp * 0.16}
                  height="4"
                  rx="2"
                  fill="rgba(255,255,255,0.35)"
                />
              </g>
              <circle r="5" fill="#070a09" stroke="#22c574" strokeWidth="1.5" />
            </g>
          ))}
        </svg>

        {/* Layer 3 (front): oscilloscope */}
        <div className={`${styles.layer} ${styles.front}`}>
          <HeroScope />
        </div>
      </motion.div>
    </div>
  );
}
