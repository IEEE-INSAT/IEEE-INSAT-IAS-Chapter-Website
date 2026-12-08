'use client';

import { useEffect, useRef, type PointerEvent } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { GAUGE_STATS } from '@/lib/siteData';
import type { GaugeStat } from '@/types/site';
import Screws from '@/components/ui/Screws';
import styles from './GaugeStats.module.scss';

// Dial: 180° sweep over the top, centre (100,100), radius 78.
const CX = 100;
const CY = 100;
const R = 78;
const ARC = `M${CX - R} ${CY} A${R} ${R} 0 0 1 ${CX + R} ${CY}`;

function polar(t: number, r: number): [number, number] {
  const a = Math.PI - t * Math.PI; // t=0 → left, t=1 → right
  return [CX + r * Math.cos(a), CY - r * Math.sin(a)];
}

interface DialTick {
  i: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  major: boolean;
}

const TICKS: DialTick[] = Array.from({ length: 21 }, (_, i) => {
  const t = i / 20;
  const major = i % 10 === 0;
  const [x1, y1] = polar(t, major ? R - 14 : R - 8);
  const [x2, y2] = polar(t, R - 2);
  return { i, x1, y1, x2, y2, major };
});

interface GaugeProps {
  stat: GaugeStat;
  index: number;
  pointer: MotionValue<number | null>;
  total: number;
}

function Gauge({ stat, index, pointer, total }: GaugeProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const level = useMotionValue(reduce ? stat.reading : 0);
  // Pointer "lean": the needle tilts a few degrees toward the cursor, with a slightly
  // under-damped spring so it trembles and settles like a real instrument.
  const centre = (index + 0.5) / total;
  const leanTarget = useTransform(pointer, (p: number | null) =>
    p === null ? 0 : Math.max(-1, Math.min(1, (p - centre) * 3)) * 5,
  );
  const lean = useSpring(leanTarget, { stiffness: 170, damping: 7, mass: 0.6 });
  const needleAngle = useTransform<number, number>(
    [level, lean],
    ([v, l]) => (v - 0.5) * 180 + l,
  );
  const arcLength = useTransform(level, (v) => Math.max(0, Math.min(1, v)));

  useEffect(() => {
    if (!inView || reduce) return undefined;
    // Under-damped spring: overshoot, swing back, settle — the IAS damped sinusoid.
    const controls = animate(level, stat.reading, {
      type: 'spring',
      stiffness: 70,
      damping: 6.5,
      mass: 1,
      delay: 0.15 + index * 0.18,
    });
    return () => controls.stop();
  }, [inView, reduce, level, stat.reading, index]);

  return (
    <article ref={ref} className={styles.card}>
      <Screws />

      <svg className={styles.dial} viewBox="0 0 200 116" aria-hidden="true">
        <path d={ARC} className={styles.track} />
        <motion.path d={ARC} className={styles.fill} style={{ pathLength: arcLength }} />
        {TICKS.map((t) => (
          <line
            key={t.i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            className={t.major ? styles.tickMajor : styles.tick}
          />
        ))}
        {stat.scale.map((label, i) => {
          const [x, y] = polar(i / 2, R - 26);
          return (
            <text key={label} x={x} y={y + 4} textAnchor="middle" className={styles.scaleText}>
              {label}
            </text>
          );
        })}
        <motion.g style={{ rotate: needleAngle, originX: 0.5, originY: 1 }}>
          <path
            d={`M${CX - 2.4} ${CY} L${CX} ${CY - R + 10} L${CX + 2.4} ${CY} Z`}
            className={styles.needle}
          />
        </motion.g>
        <circle cx={CX} cy={CY} r="7" className={styles.hub} />
        <circle cx={CX} cy={CY} r="2.2" className={styles.hubDot} />
      </svg>

      <motion.div
        className={styles.readout}
        initial={reduce ? false : { opacity: 0 }}
        animate={inView ? { opacity: [0, 1, 0.25, 1, 0.6, 1] } : undefined}
        transition={{
          duration: 0.55,
          times: [0, 0.15, 0.3, 0.5, 0.7, 1],
          delay: 0.9 + index * 0.18,
        }}
      >
        <span className={styles.value}>{stat.value}</span>
        <span className={styles.unit}>{stat.unit}</span>
      </motion.div>

      <h3 className={styles.label}>{stat.label}</h3>
      <p className={styles.detail}>{stat.detail}</p>
    </article>
  );
}

export default function GaugeStats() {
  const reduce = useReducedMotion();
  // Horizontal pointer position across the grid (0 → 1), or null when outside.
  const pointer = useMotionValue<number | null>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const r = event.currentTarget.getBoundingClientRect();
    pointer.set((event.clientX - r.left) / r.width);
  };

  return (
    <div
      className={styles.grid}
      onPointerMove={onMove}
      onPointerLeave={() => pointer.set(null)}
    >
      {GAUGE_STATS.map((stat, index) => (
        <Gauge
          key={stat.id}
          stat={stat}
          index={index}
          pointer={pointer}
          total={GAUGE_STATS.length}
        />
      ))}
    </div>
  );
}
