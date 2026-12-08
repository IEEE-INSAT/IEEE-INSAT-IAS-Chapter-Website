'use client';

import { motion, useReducedMotion } from 'motion/react';
import Eyebrow from '@/components/ui/Eyebrow';
import Screws from '@/components/ui/Screws';
import styles from './AboutIntro.module.scss';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Small mark used on the mission / vision cards.
const MARK =
  'M1 9 H8 C10 9 10.6 1.5 13 1.5 C15.4 1.5 15.8 9 17.4 9 C19 9 19.6 14.6 21.6 14.6 C23.4 14.6 24 9 25.4 9 C26.4 9 27 5.6 28.2 5.6 C29.4 5.6 29.8 9 31 9 H37';

const fade = (reduce: boolean | null, delay = 0) => ({
  initial: reduce ? (false as const) : { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export interface AboutIntroProps {
  vision?: {
    mission: string;
    vision: string;
  };
}

/**
 * About: who we are, then mission and vision. Deliberately calm: a single heading,
 * then the two statements on the site's screwed green plates, each marked with the
 * IAS damped sinusoid. Only a soft fade-in; nothing loops or follows the scroll.
 */
export default function AboutIntro({ vision }: AboutIntroProps) {
  const reduce = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby="who-heading">
      <div className="container">
        <motion.div className={styles.who} {...fade(reduce)}>
          <Eyebrow>Who we are</Eyebrow>
          <h2 id="who-heading" className={styles.title}>
            Engineers in the making, <span>on the factory floor.</span>
          </h2>
        </motion.div>

        <div className={styles.mv}>
          {[
            { label: 'Our mission', text: vision?.mission },
            { label: 'Our vision', text: vision?.vision },
          ].map((item, i) => (
            <motion.article key={item.label} className={styles.card} {...fade(reduce, i * 0.1)}>
              <Screws tilt={2} size={7} inset={11} />
              <div className={styles.cardHead}>
                <svg className={styles.mark} viewBox="0 0 38 16" aria-hidden="true">
                  <path d={MARK} />
                </svg>
                <span className={styles.label}>{item.label}</span>
              </div>
              <p className={styles.statement}>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
