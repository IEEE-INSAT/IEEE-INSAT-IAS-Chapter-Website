'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CHAPTER_INFO } from '@/lib/siteData';
import styles from './HeroSection.module.scss';

export default function HeroSection() {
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
        <motion.div
          className={styles.editorialBlock}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.eyebrow}>
            STUDENT BRANCH CHAPTER · MANDATE {CHAPTER_INFO.mandate}
          </p>

          <h1 id="hero-heading" className={styles.title}>
            IEEE <span className={styles.titleAccent}>IAS</span>
          </h1>

          <div className={styles.subBrandRow}>
            <span className={styles.hairline} aria-hidden="true" />
            <span className={styles.subBrand}>I N S A T &nbsp; C H A P T E R</span>
          </div>

          <p className={styles.lead}>
            A student engineering community at INSAT bridging academic research
            and real industrial practice through technical workshops, field
            visits, and engineering challenges.
          </p>

          <div className={styles.ctaRow}>
            <Link href="/about" className={styles.primaryCta}>
              Discover the chapter
            </Link>
            <Link href="/activities" className={styles.secondaryCta}>
              <span>Our activities</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className={`container ${styles.bottomMeta}`}>
        <span className={styles.metaLeft}>INSAT · Centre Urbain Nord, Tunis</span>

        <a
          href="#impact"
          className={styles.scrollMouse}
          aria-label="Scroll down to chapter overview"
        >
          <span className={styles.scrollWheel} aria-hidden="true" />
        </a>

        <span className={styles.metaRight}>Industry Applications Society</span>
      </div>
    </section>
  );
}
