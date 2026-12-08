'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { preload } from 'react-dom';
import { ATLAS, FRAME, PIECES, type LogoPiece } from './logoPieces';
import styles from './IntroSplash.module.scss';

const INTRO_DEFAULT_VARIANT = 2;
export const INTRO_DONE_EVENT = 'ias:intro-done';
const STORAGE_KEY = 'ias-intro-seen';

// ── Waveform centre line, in logo-frame units (640 × 506) ────────────────────
const BASE_Y = 210;
const X_START = 232; // inside the block that follows "IAS"
const X_END = 634; // right end of the logo's baseline
const X_INNER = 290; // where the logo's straight inner baseline starts

type WaveCmd = readonly [string, ...number[]];

const WAVE: readonly WaveCmd[] = [
  ['M', 232, 210],
  ['L', 290, 210],
  ['C', 302, 210, 309, 203, 313, 185],
  ['L', 346, 50],
  ['C', 352, 20, 386, 20, 392, 50],
  ['L', 448, 340],
  ['C', 453, 380, 502, 380, 507, 340],
  ['L', 548, 160],
  ['C', 553, 128, 572, 128, 576, 160],
  ['L', 584, 196],
  ['C', 587, 208, 592, 210, 600, 210],
  ['L', 634, 210],
];
const MASK_LEAD = 32;

const BRUSH = Array.from({ length: 10 }, (_, i) => {
  const u = i / 9;
  return { lag: 4 + 190 * u, w: 4 + 116 * (1 - (1 - u) ** 2.2) };
});

const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
const EASE_IN_OUT = 'cubic-bezier(0.76, 0, 0.24, 1)';

// ── Small maths helpers ──────────────────────────────────────────────────────
const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));
const smooth = (t: number): number => t * t * (3 - 2 * t);

/** Monotone cubic interpolation through [t, value] keys: speed changes stay smooth. */
function track(keys: readonly [number, number][]): (t: number) => number {
  const n = keys.length;
  const d: number[] = [];
  const m = new Array<number>(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    d.push((keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]));
  }
  for (let i = 1; i < n - 1; i++) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  }
  m[0] = 0; // start from rest
  m[n - 1] = d[n - 2]; // keep moving at the end
  return (t: number) => {
    if (t <= keys[0][0]) return keys[0][1];
    if (t >= keys[n - 1][0]) return keys[n - 1][1] + m[n - 1] * (t - keys[n - 1][0]);
    let i = 0;
    while (t > keys[i + 1][0]) i++;
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    const h = t1 - t0;
    const s = (t - t0) / h;
    const s2 = s * s;
    const s3 = s2 * s;
    return (
      (2 * s3 - 3 * s2 + 1) * v0 +
      (s3 - 2 * s2 + s) * h * m[i] +
      (-2 * s3 + 3 * s2) * v1 +
      (s3 - s2) * h * m[i + 1]
    );
  };
}

function wavePath(map: (x: number, y: number) => [number, number]): string {
  return WAVE.map(([cmd, ...c]) => {
    const pts: string[] = [];
    for (let k = 0; k < c.length; k += 2) {
      const [x, y] = map(c[k], c[k + 1]);
      pts.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    return cmd + pts.join(' ');
  }).join('');
}

// Brush path in frame units (same curve, starting a little further left).
const MASK_D = `M${X_START - MASK_LEAD} ${BASE_Y}L${wavePath((x, y) => [x, y]).slice(1)}`;

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

// ── Static layout of the logo pieces ─────────────────────────────────────────
const pct = (v: number, total: number): string => `${(v / total) * 100}%`;

function spriteStyle(p: LogoPiece, box: Box): CSSProperties {
  return {
    left: pct(p.x - box.x, box.w),
    top: pct(p.y - box.y, box.h),
    width: pct(p.w, box.w),
    height: pct(p.h, box.h),
    backgroundImage: `url(${ATLAS.src})`,
    backgroundSize: `${(ATLAS.width / p.aw) * 100}% ${(ATLAS.height / p.ah) * 100}%`,
    backgroundPosition: `${(p.ax / (ATLAS.width - p.aw)) * 100}% ${(p.ay / (ATLAS.height - p.ah)) * 100}%`,
  };
}

const FRAME_BOX: Box = { x: 0, y: 0, w: FRAME.width, h: FRAME.height };
const WAVE_PIECE = PIECES.find((p) => p.g === 'wave')!;
const LINE_GROUPS = (['l1', 'l2', 'l3', 'l4'] as const).map((g) => {
  const items = PIECES.filter((p) => p.g === g);
  const x = Math.min(...items.map((p) => p.x)) - 4;
  const y = Math.min(...items.map((p) => p.y)) - 4;
  const w = Math.max(...items.map((p) => p.x + p.w)) - x + 4;
  const h = Math.max(...items.map((p) => p.y + p.h)) - y + 4;
  return { g, items, box: { x, y, w, h } };
});
const LOOSE = PIECES.filter((p) => p.g === 'ias' || p.g === 'reg');

// The wave piece as an SVG image (used under the brush mask).
const WAVE_IMG = (() => {
  const s = WAVE_PIECE.w / WAVE_PIECE.aw;
  return {
    x: WAVE_PIECE.x - WAVE_PIECE.ax * s,
    y: WAVE_PIECE.y - WAVE_PIECE.ay * s,
    width: ATLAS.width * s,
    height: ATLAS.height * s,
  };
})();

interface PenClock {
  endSpeed: number;
  at: (u: number) => number;
}

interface MeasureGeom {
  end: number;
  lead: number;
  y: number;
  pen: PenClock;
  w: number;
  vw: number;
}

// ── Component ────────────────────────────────────────────────────────────────
export default function IntroSplash() {
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const runnerRef = useRef<SVGLineElement | null>(null);
  const threadRef = useRef<SVGPathElement | null>(null);
  const headRef = useRef<SVGCircleElement | null>(null);
  const tipRef = useRef<SVGCircleElement | null>(null);
  const brushSvgRef = useRef<SVGSVGElement | null>(null);
  const brushPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const brushLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const wavePieceRef = useRef<HTMLDivElement | null>(null);

  preload(ATLAS.src, { as: 'image', fetchPriority: 'high' });

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== 'on') {
      setMounted(false);
      return undefined;
    }

    const param = new URLSearchParams(window.location.search).get('intro');
    const variant = param === '1' || param === '2' ? Number(param) : INTRO_DEFAULT_VARIANT;

    const root = rootRef.current;
    const logo = logoRef.current;
    const inner = innerRef.current;
    const svg = svgRef.current;
    const runner = runnerRef.current;
    const thread = threadRef.current;
    const head = headRef.current;
    const tip = tipRef.current;
    const brushSvg = brushSvgRef.current;
    const brushPaths = brushPathRefs.current;
    const brushLines = brushLineRefs.current;
    const wavePiece = wavePieceRef.current;
    if (
      !root ||
      !logo ||
      !inner ||
      !svg ||
      !runner ||
      !thread ||
      !head ||
      !tip ||
      !brushSvg ||
      !wavePiece ||
      !brushPaths[0]
    ) {
      return undefined;
    }

    const q = (sel: string): HTMLElement[] => Array.from(root.querySelectorAll<HTMLElement>(sel));

    let raf = 0;
    let start = 0;
    let rect = logo.getBoundingClientRect();
    let vw = window.innerWidth;
    let lettersIn = false;
    let breathing: Animation | null = null;
    let exiting = false;
    const timers: number[] = [];
    const later = (fn: () => void, sec: number) => timers.push(window.setTimeout(fn, sec * 1000));
    const atlas = new Image();
    atlas.src = ATLAS.src;

    const onResize = () => {
      rect = logo.getBoundingClientRect();
      vw = window.innerWidth;
    };
    window.addEventListener('resize', onResize);
    if (window.scrollY) window.scrollTo(0, 0);

    const map = (x: number, y: number): [number, number] => {
      const s = rect.width / FRAME.width;
      return [rect.left + x * s, rect.top + y * s];
    };

    const setLine = (el: SVGLineElement, x1: number, x2: number, y: number, alpha = 1) => {
      el.setAttribute('x1', String(x1));
      el.setAttribute('x2', String(Math.max(x1, x2)));
      el.setAttribute('y1', String(y));
      el.setAttribute('y2', String(y));
      el.style.opacity = String(x2 > x1 ? alpha : 0);
    };
    const setHead = (x: number, y: number, alpha: number) => {
      head.setAttribute('cx', String(x));
      head.setAttribute('cy', String(y));
      head.style.opacity = String(alpha);
    };
    const showSolidWave = (transform = 'none') => {
      wavePiece.style.visibility = 'visible';
      wavePiece.style.transform = transform;
    };

    const SUMMITS: readonly [number, number][] = [
      [369, 27],
      [479, 371],
      [562, 136],
    ];
    const makePen = (
      pathEl: SVGPathElement,
      endS: number,
      leadS: number,
      dur: number,
    ): PenClock => {
      const scale = rect.width / FRAME.width;
      const apex = SUMMITS.map(([x, y]) => map(x, y));
      const R = 64 * scale;
      const N = 480;
      const step = endS / N;
      const T = new Float64Array(N + 1);
      for (let i = 1; i <= N; i++) {
        const s = (i - 0.5) * step;
        let v = 2.6;
        if (s > leadS) {
          const p = pathEl.getPointAtLength(s);
          const d = Math.min(...apex.map(([ax, ay]) => Math.hypot(p.x - ax, p.y - ay)));
          v = 0.16 + 0.84 * smooth(clamp(d / R, 0, 1));
        }
        T[i] = T[i - 1] + step / v;
      }
      const total = T[N];
      const ease = (u: number) => -u * u * u + 2 * u * u;
      return {
        endSpeed: total / dur,
        at(u: number) {
          if (u <= 0) return 0;
          if (u >= 1) return endS;
          const tau = total * ease(u);
          let lo = 0;
          let hi = N;
          while (hi - lo > 1) {
            const mid = (lo + hi) >> 1;
            if (T[mid] < tau) lo = mid;
            else hi = mid;
          }
          return (lo + (tau - T[lo]) / (T[hi] - T[lo] || 1)) * step;
        },
      };
    };

    const maskTotal = brushPaths[0].getTotalLength();
    const lastLag = BRUSH[BRUSH.length - 1].lag;
    let settled = false;
    const brushTo = (brushHead: number, headX: number) => {
      if (settled) return;
      BRUSH.forEach(({ lag }, i) => {
        const bp = brushPaths[i];
        const bl = brushLines[i];
        if (!bp || !bl) return;
        const len = clamp(brushHead - lag, 0, maskTotal);
        bp.style.strokeDasharray = `${len} ${maskTotal + 400}`;
        bp.style.opacity = len > 0 ? '1' : '0';
        const x2 = clamp(headX - lag * 0.7, X_INNER, X_END);
        bl.setAttribute('x2', String(x2));
        bl.style.opacity = x2 > X_INNER ? '1' : '0';
      });
      if (brushHead - lastLag >= maskTotal && headX - lastLag * 0.7 >= X_END) {
        settled = true;
        showSolidWave();
        brushSvg.style.visibility = 'hidden';
      }
    };

    let geom: MeasureGeom | null = null;
    const measure = (dur: number): MeasureGeom => {
      const [xa, y] = map(X_START, BASE_Y);
      thread.setAttribute('d', `M-12 ${y.toFixed(2)}L${wavePath(map).slice(1)}`);
      const end = thread.getTotalLength();
      const lead = xa + 12;
      return { end, lead, y, pen: makePen(thread, end, lead, dur), w: rect.width, vw };
    };
    const penAt = (t: number, t0: number, dur: number) => {
      if (!geom || geom.w !== rect.width || geom.vw !== vw) geom = measure(dur);
      const { end, lead, y, pen } = geom;
      const scale = rect.width / FRAME.width;
      const [xb] = map(X_END, BASE_Y);
      const u = (t - t0) / dur;
      if (u < 1) {
        const s = pen.at(u);
        const p = thread.getPointAtLength(s);
        return {
          s,
          x: p.x,
          y: p.y,
          brush: (s - lead) / scale + MASK_LEAD,
          fx: (p.x - rect.left) / scale,
        };
      }
      const dt = t - t0 - dur;
      const x = xb + pen.endSpeed * dt + 1600 * dt * dt;
      return {
        s: end + (x - xb),
        x,
        y,
        brush: maskTotal + (x - xb) / scale,
        fx: (x - rect.left) / scale,
      };
    };

    let lettersAt: number;
    let frame: (t: number) => void;

    if (variant === 1) {
      const T0 = 0;
      const DUR = 1.5;
      lettersAt = T0 + DUR - 0.12;

      frame = (t: number) => {
        const headPt = penAt(t, T0, DUR);
        if (!geom) return;
        const { end, lead } = geom;
        const tailS = clamp(
          track([
            [0.32, 0],
            [T0 + DUR, lead + (end - lead) * 0.6],
            [T0 + DUR + 0.42, end + vw],
          ])(t),
          0,
          headPt.s,
        );
        const visibleWave = Math.max(0, Math.min(headPt.s, end) - tailS);
        thread.style.strokeDasharray = `0 ${tailS} ${visibleWave} ${end + 10}`;
        thread.style.opacity = '1';
        const [xb, y] = map(X_END, BASE_Y);
        setLine(
          runner,
          Math.max(xb, tailS - end + xb),
          Math.min(headPt.x, vw + 12),
          y,
          headPt.s > end ? 1 : 0,
        );
        setHead(headPt.x, headPt.y, headPt.x < vw + 10 ? 1 : 0);
        tip.style.opacity = '0';
        brushTo(headPt.brush, headPt.fx);
      };
    } else {
      const T0 = 0.3;
      const DUR = 1.6;
      lettersAt = T0 + DUR - 0.14;
      thread.style.opacity = '0';

      frame = (t: number) => {
        const pen = penAt(t, T0, DUR);
        const headX = Math.min(vw + 12, track([[0, -12], [0.42, vw + 12]])(t));
        const [, y] = map(X_START, BASE_Y);

        runner.setAttribute('x1', String(pen.x));
        runner.setAttribute('y1', String(pen.y));
        runner.setAttribute('x2', String(Math.max(pen.x, headX)));
        runner.setAttribute('y2', String(y));
        runner.style.opacity = pen.x < vw + 10 ? '1' : '0';

        setHead(headX, y, headX < vw ? 1 : Math.max(0, 1 - (t - 0.42) / 0.12));
        tip.setAttribute('cx', String(pen.x));
        tip.setAttribute('cy', String(pen.y));
        tip.style.opacity = String(pen.x < vw ? clamp((t - T0) / 0.2, 0, 1) : 0);
        brushTo(pen.brush, pen.fx);
      };
    }

    const animateEl = (
      el: Element,
      keyframes: Keyframe[] | PropertyIndexedKeyframes,
      opts: KeyframeAnimationOptions,
    ) => el.animate(keyframes, { fill: 'both', easing: EASE_OUT, ...opts });

    const bringLetters = (instant = false) => {
      if (lettersIn) return;
      lettersIn = true;
      logo.dataset.revealed = 'true';
      const ms = (s: number) => (instant ? 0 : s * 1000);

      q('[data-piece="ias"]').forEach((el, i) =>
        animateEl(
          el,
          [
            { opacity: 0, transform: 'translateX(-70%) skewX(-16deg)', filter: 'blur(6px)' },
            { opacity: 1, transform: 'none', filter: 'blur(0px)' },
          ],
          { duration: ms(0.75), delay: ms((2 - i) * 0.06) },
        ),
      );

      LINE_GROUPS.forEach(({ g }, line) => {
        q(`[data-line="${g}"] [data-piece]`).forEach((el, i) =>
          animateEl(el, [{ transform: 'translateY(108%)' }, { transform: 'none' }], {
            duration: ms(0.62),
            delay: ms(0.12 + line * 0.07 + i * 0.012),
          }),
        );
      });

      q('[data-piece="reg"]').forEach((el) =>
        animateEl(el, [{ opacity: 0 }, { opacity: 1 }], { duration: ms(0.45), delay: ms(0.7) }),
      );
    };

    const HOLD = 1.5;
    const holdAt = () => lettersAt + 0.85;
    const exitAt = () => holdAt() + HOLD;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      release();
      html.dataset.intro = 'done';
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {}
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
      setMounted(false);
    };

    const pickTarget = (): HTMLElement | undefined => {
      const vh = window.innerHeight;
      return ['hero', 'nav']
        .map((name) => document.querySelector<HTMLElement>(`[data-intro-target="${name}"]`))
        .find((el): el is HTMLElement => {
          const r = el?.getBoundingClientRect();
          return Boolean(r && r.width > 0 && r.bottom > 0 && r.top < vh);
        });
    };

    const exit = (fast = false) => {
      if (exiting) return;
      exiting = true;
      cancelAnimationFrame(raf);
      timers.forEach((id) => clearTimeout(id));
      if (fast) {
        brushSvg.style.visibility = 'hidden';
        svg.style.opacity = '0';
        showSolidWave();
      }
      bringLetters(fast);
      root.style.pointerEvents = 'none';
      animateEl(svg, [{ opacity: 0 }], { duration: 250 });

      const duration = fast ? 650 : 1000;
      const breathScale = breathing ? Number(getComputedStyle(inner).scale) || 1 : 1;
      breathing?.cancel();
      animateEl(inner, [{ scale: breathScale }, { scale: 1 }], { duration, easing: EASE_IN_OUT });

      const from = logo.getBoundingClientRect();
      const target = pickTarget();
      if (target) {
        const to = target.getBoundingClientRect();
        target.dataset.introLanding = 'true';
        const glow = target.dataset.introTarget === 'nav';
        animateEl(
          logo,
          [
            { transform: 'none', filter: 'drop-shadow(0 0 0 rgba(0, 150, 77, 0))' },
            {
              transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`,
              filter: glow
                ? 'drop-shadow(0 0 10px rgba(0, 150, 77, 0.58))'
                : 'drop-shadow(0 0 0 rgba(0, 150, 77, 0))',
            },
          ],
          { duration, easing: EASE_IN_OUT },
        );
      } else {
        animateEl(logo, [{ opacity: 1 }, { opacity: 0, transform: 'scale(0.96)' }], {
          duration: duration * 0.6,
        });
      }
      const bg = root.querySelector('[data-backdrop]');
      if (bg) {
        animateEl(bg, [{ opacity: 1 }, { opacity: 0 }], {
          duration: duration * 0.7,
          delay: duration * 0.25,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        }).finished.then(() => later(finish, (duration * 0.06) / 1000));
      } else {
        later(finish, duration / 1000);
      }
      window.setTimeout(finish, duration + 900);
    };

    const tick = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      frame(t);
      if (t >= lettersAt && !lettersIn) bringLetters();
      if (t >= holdAt() && !breathing) {
        breathing = animateEl(inner, [{ scale: 1 }, { scale: 1.025 }], {
          duration: HOLD * 1000 + 200,
          easing: 'cubic-bezier(0.3, 0, 0.7, 1)',
        });
      }
      if (t >= exitAt()) {
        exit();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      rect = logo.getBoundingClientRect();
      raf = requestAnimationFrame(tick);
    };
    atlas.onload = go;
    atlas.onerror = go;
    if (atlas.complete) go();
    later(go, 0.6);

    const skip = () => exit(true);

    const skipByTap = () => {
      const until = performance.now() + 800;
      const swallow = (e: MouseEvent) => {
        if (performance.now() > until) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      };
      window.addEventListener('click', swallow, true);
      window.setTimeout(() => window.removeEventListener('click', swallow, true), 900);
      skip();
    };
    const blockScroll = (e: Event) => {
      e.preventDefault();
      skip();
    };
    const SCROLL_KEYS = [' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'];
    const onKey = (e: KeyboardEvent) => {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        ['Tab', 'Shift', 'Alt', 'Control', 'Meta'].includes(e.key)
      ) {
        return;
      }
      if (SCROLL_KEYS.includes(e.key)) e.preventDefault();
      skip();
    };
    window.addEventListener('wheel', blockScroll, { passive: false });
    window.addEventListener('touchmove', blockScroll, { passive: false });
    window.addEventListener('keydown', onKey);
    root.addEventListener('pointerdown', skipByTap);

    function release() {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', blockScroll);
      window.removeEventListener('touchmove', blockScroll);
      window.removeEventListener('keydown', onKey);
      root?.removeEventListener('pointerdown', skipByTap);
    }

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((id) => clearTimeout(id));
      release();
    };
  }, []);

  if (!mounted) return null;

  return (
    <div ref={rootRef} className={styles.overlay} aria-hidden="true">
      <div className={styles.backdrop} data-backdrop />

      <div ref={logoRef} className={styles.logo}>
        <div ref={innerRef} className={styles.logoInner}>
          {/* the wave, revealed through a brush-shaped mask that follows the pen */}
          <svg
            ref={brushSvgRef}
            className={styles.brush}
            viewBox={`0 0 ${FRAME.width} ${FRAME.height}`}
            preserveAspectRatio="none"
          >
            <defs>
              <clipPath id="ias-intro-wave-clip">
                <rect
                  x={WAVE_PIECE.x}
                  y={WAVE_PIECE.y}
                  width={WAVE_PIECE.w}
                  height={WAVE_PIECE.h}
                />
              </clipPath>
              <mask
                id="ias-intro-brush"
                maskUnits="userSpaceOnUse"
                x="-80"
                y="-80"
                width={FRAME.width + 160}
                height={FRAME.height + 160}
              >
                {BRUSH.map(({ w }, i) => (
                  <path
                    key={`p${i}`}
                    ref={(el) => {
                      brushPathRefs.current[i] = el;
                    }}
                    d={MASK_D}
                    fill="none"
                    stroke="#fff"
                    strokeWidth={w}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ opacity: 0 }}
                  />
                ))}
                {BRUSH.map(({ w }, i) => (
                  <line
                    key={`l${i}`}
                    ref={(el) => {
                      brushLineRefs.current[i] = el;
                    }}
                    x1={X_INNER}
                    x2={X_INNER}
                    y1={BASE_Y}
                    y2={BASE_Y}
                    stroke="#fff"
                    strokeWidth={Math.min(w, 40)}
                    strokeLinecap="round"
                    style={{ opacity: 0 }}
                  />
                ))}
              </mask>
            </defs>
            <g mask="url(#ias-intro-brush)" clipPath="url(#ias-intro-wave-clip)">
              <image href={ATLAS.src} {...WAVE_IMG} preserveAspectRatio="none" />
            </g>
          </svg>

          <div
            ref={wavePieceRef}
            data-piece="wave"
            className={`${styles.piece} ${styles.wave}`}
            style={spriteStyle(WAVE_PIECE, FRAME_BOX)}
          />
          {LOOSE.map((p) => (
            <div
              key={p.id}
              data-piece={p.g}
              className={styles.piece}
              style={spriteStyle(p, FRAME_BOX)}
            />
          ))}
          {LINE_GROUPS.map(({ g, items, box }) => (
            <div
              key={g}
              data-line={g}
              className={styles.line}
              style={{
                left: pct(box.x, FRAME.width),
                top: pct(box.y, FRAME.height),
                width: pct(box.w, FRAME.width),
                height: pct(box.h, FRAME.height),
              }}
            >
              {items.map((p) => (
                <div
                  key={p.id}
                  data-piece={g}
                  className={styles.piece}
                  style={spriteStyle(p, box)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <svg ref={svgRef} className={styles.stroke} width="100%" height="100%">
        <defs>
          <radialGradient id="ias-intro-head">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="0.35" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line ref={runnerRef} className={styles.wire} />
        <path ref={threadRef} className={styles.wire} fill="none" />
        <circle ref={headRef} r="14" fill="url(#ias-intro-head)" className={styles.head} />
        <circle ref={tipRef} r="12" fill="url(#ias-intro-head)" className={styles.head} />
      </svg>

      <span className={styles.hint}>Click or scroll to skip</span>
    </div>
  );
}
