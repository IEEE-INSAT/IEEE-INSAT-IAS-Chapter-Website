'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from 'motion/react';
import { Maximize2 } from 'lucide-react';
import Lightbox from '@/components/Lightbox';
import { HOME_MOMENTS } from '@/lib/siteData';
import { localSized } from '@/lib/media';
import type { HomeMoment, LightboxPhoto } from '@/types/site';
import styles from './MomentsBoard.module.scss';

interface PrintLayout {
  left: number;
  top: number;
  width: number;
  rot: number;
  depth: number;
}

// Desktop composition on the drawing sheet (percent of board), tilt in degrees,
// and `depth` = how strongly each print drifts while the page scrolls (parallax).
const LAYOUT: PrintLayout[] = [
  { left: 2.5, top: 3, width: 27, rot: -2.6, depth: 0.8 },
  { left: 33, top: 2, width: 15, rot: 2.2, depth: -0.6 },
  { left: 53, top: 5, width: 28, rot: -1.4, depth: 0.5 },
  { left: 4, top: 53, width: 24, rot: 2.4, depth: -0.6 },
  { left: 33.5, top: 50, width: 28, rot: -1.8, depth: 0.6 },
  { left: 67, top: 52, width: 27, rot: 2.2, depth: -0.5 },
];

interface PrintProps {
  moment: HomeMoment;
  index: number;
  layout: PrintLayout;
  progress: MotionValue<number>;
  onOpen: (idx: number) => void;
  parallax: boolean;
}

function Print({ moment, index, layout, progress, onOpen, parallax }: PrintProps) {
  const reduce = useReducedMotion();
  const y = useTransform(progress, [0, 1], [70 * layout.depth, -70 * layout.depth]);
  const fig = String(index + 1).padStart(2, '0');

  const figureStyle: MotionStyle & Record<`--${string}`, string | number> = {
    '--left': `${layout.left}%`,
    '--top': `${layout.top}%`,
    '--w': `${layout.width}%`,
    '--rot': `${layout.rot}deg`,
    rotate: layout.rot,
    y: reduce || !parallax ? 0 : y,
  };

  return (
    <motion.figure
      className={styles.print}
      style={figureStyle}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
    >
      <button
        type="button"
        className={styles.printButton}
        onClick={() => onOpen(index)}
        aria-label={`Open photo: ${[moment.title, moment.year].filter(Boolean).join(' ')}`}
      >
        <span
          className={styles.photoWrap}
          style={{ aspectRatio: `${moment.width} / ${moment.height}` }}
        >
          <img
            src={localSized(moment.src, 600)}
            srcSet={`${localSized(moment.src, 600)} 560w, ${localSized(moment.src, 1200)} 1100w`}
            sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 28vw"
            alt={moment.alt}
            width={moment.width}
            height={moment.height}
            loading="lazy"
            decoding="async"
            className={styles.photo}
          />
          <span className={`${styles.crop} ${styles.c1}`} aria-hidden="true" />
          <span className={`${styles.crop} ${styles.c2}`} aria-hidden="true" />
          <span className={`${styles.crop} ${styles.c3}`} aria-hidden="true" />
          <span className={`${styles.crop} ${styles.c4}`} aria-hidden="true" />
          <span className={styles.zoom} aria-hidden="true">
            <Maximize2 size={15} />
          </span>
        </span>
        <figcaption className={styles.caption}>
          <span className={styles.fig}>FIG. {fig}</span>
          <span className={styles.captionTitle}>{moment.title}</span>
          {moment.year && <span className={styles.captionYear}>{moment.year}</span>}
        </figcaption>
      </button>
    </motion.figure>
  );
}

export default function MomentsBoard() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [parallax, setParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setParallax(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: boardRef,
    offset: ['start end', 'end start'],
  });

  const lightboxPhotos: LightboxPhoto[] = HOME_MOMENTS.map((m) => ({
    media: { source: 'local', path: m.src, alt: m.alt },
    caption: [m.title, m.year].filter(Boolean).join(' · '),
  }));

  return (
    <>
      <div ref={boardRef} className={styles.board}>
        {HOME_MOMENTS.map((moment, index) => (
          <Print
            key={moment.id}
            moment={moment}
            index={index}
            layout={LAYOUT[index % LAYOUT.length]}
            progress={scrollYProgress}
            onOpen={setActive}
            parallax={parallax}
          />
        ))}
      </div>

      <Lightbox
        photos={lightboxPhotos}
        activeIndex={active}
        onClose={() => setActive(null)}
        onNavigate={setActive}
      />
    </>
  );
}
