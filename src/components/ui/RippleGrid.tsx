'use client';

import { useEffect, useRef } from 'react';
import styles from './RippleGrid.module.scss';

const CELL = 46; // px
const RADIUS = 150; // px, fixed spotlight radius around the cursor
const CORE = 0.45; // fraction of the radius where blocks are fully visible

/**
 * Faint square grid behind a section. While the mouse is over the section, the
 * blocks inside a fixed radius around the cursor become visible (full strength near
 * the cursor, soft falloff to the edge of the circle); everything outside stays a
 * faint, blurred grid. No wave animation.
 *
 * Drawn on one <canvas>, redrawn only when the pointer moves (at most once per
 * frame). Fading in/out is a CSS opacity transition on the canvas (compositor).
 * Place it as the first child of a `position: relative` section.
 */
export default function RippleGrid() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const canvas = canvasRef.current;
    const host = grid?.parentElement;
    if (!grid || !canvas || !host) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let raf = 0;
    let px = -1;
    let py = -1;

    const roundRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r);
      else ctx.rect(x, y, w, h);
    };

    const draw = () => {
      raf = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cols * CELL, rows * CELL);
      const reach = Math.ceil(RADIUS / CELL) + 1;
      const pc = Math.floor(px / CELL);
      const pr = Math.floor(py / CELL);
      const inner = CELL - 2; // 1px margin each side
      for (let r = Math.max(0, pr - reach); r <= Math.min(rows - 1, pr + reach); r += 1) {
        for (let c = Math.max(0, pc - reach); c <= Math.min(cols - 1, pc + reach); c += 1) {
          const cx = c * CELL + CELL / 2;
          const cy = r * CELL + CELL / 2;
          const d = Math.hypot(cx - px, cy - py) / RADIUS;
          if (d >= 1) continue;
          // full strength in the core, smooth falloff to the circle's edge
          const t = d <= CORE ? 1 : 1 - (d - CORE) / (1 - CORE);
          const amp = t * t * (3 - 2 * t);
          const x = c * CELL + 1;
          const y = r * CELL + 1;
          roundRect(x, y, inner, inner, 3);
          ctx.fillStyle = `rgba(0, 150, 77, ${(0.16 * amp).toFixed(3)})`;
          ctx.fill();
          roundRect(x + 0.5, y + 0.5, inner - 1, inner - 1, 2.5);
          ctx.strokeStyle = `rgba(34, 197, 116, ${(0.42 * amp).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cols * CELL * dpr);
      canvas.height = Math.round(rows * CELL * dpr);
      canvas.style.width = `${cols * CELL}px`;
      canvas.style.height = `${rows * CELL}px`;
      if (px >= 0) draw();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !cols) return;
      const rect = grid.getBoundingClientRect();
      px = event.clientX - rect.left;
      py = event.clientY - rect.top;
      grid.setAttribute('data-lit', '');
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onLeave = () => {
      grid.removeAttribute('data-lit'); // canvas fades out via CSS
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={gridRef} className={styles.grid} aria-hidden="true">
      <span className={styles.haze} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
