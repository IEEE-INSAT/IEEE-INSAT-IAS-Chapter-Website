'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import IndustrialButton from '@/components/ui/IndustrialButton';
import { INTRO_DONE_EVENT } from '@/components/intro/IntroSplash';
import HeroMachine from './HeroMachine';
import TypedLine from './TypedLine';
import styles from './HeroSection.module.scss';

const TYPED_WORDS = ['technical workshops', 'industrial visits', 'engineering challenges', 'hands-on bootcamps'];

export default function HeroSection() {
  // The tagline and buttons wait for the opening sequence to land its logo.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.intro !== 'on') {
      setReady(true);
      return undefined;
    }
    const onDone = () => setReady(true);
    window.addEventListener(INTRO_DONE_EVENT, onDone);
    return () => window.removeEventListener(INTRO_DONE_EVENT, onDone);
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      {/* Clean deep obsidian canvas with subtle architectural line (no background photo) */}
      <svg
        className={styles.arcOverlay}
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 220 C320 40 760 -10 1480 48"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className={`container ${styles.content}`}>
        <div className={styles.editorialBlock}>
          <h1 id="hero-heading" className={styles.title}>
            {/* the opening sequence lands its logo exactly on this image */}
            <img
              src="/images/logos/ias-insat-white-hd.webp"
              alt="IEEE Industry Applications Society — INSAT Student Branch Chapter"
              className={styles.logo}
              width={1101}
              height={870}
              data-intro-target="hero"
              fetchPriority="high"
            />
          </h1>

          <motion.div
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          >
            <TypedLine prefix="Linking research to practice through" words={TYPED_WORDS} play={ready} />
          </motion.div>

          <motion.div
            className={styles.ctaRow}
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          >
            <IndustrialButton href="/about" size="lg">Discover the chapter</IndustrialButton>
            <IndustrialButton href="/activities" variant="ghost" size="lg">
              Our activities
            </IndustrialButton>
          </motion.div>
        </div>

        <div className={styles.machineCol}>
          <HeroMachine />
        </div>
      </div>

      <div className={`container ${styles.bottomMeta}`}>
        <a
          href="#impact"
          className={styles.scrollMouse}
          aria-label="Scroll down to chapter overview"
        >
          <span className={styles.scrollWheel} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
