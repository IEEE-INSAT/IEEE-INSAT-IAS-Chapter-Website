'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  CHAPTER_INFO,
  EXECUTIVE_BOARD_2026_2027,
  FEATURED_EVENTS,
} from '@/lib/siteData';
import { localSized } from '@/lib/media';
import type { FeaturedEvent, Officer } from '@/types/site';
import IndustrialButton from '@/components/ui/IndustrialButton';
import Eyebrow from '@/components/ui/Eyebrow';
import RippleGrid from '@/components/ui/RippleGrid';
import Screws from '@/components/ui/Screws';
import OfficersOrbit from '@/components/officers/OfficersOrbit';
import GaugeStats from './GaugeStats';
import MomentsBoard from './MomentsBoard';
import InterestsLine from './InterestsLine';
import RecentLog from './RecentLog';
import SponsorsMarquee from './SponsorsMarquee';
import ContactBand from './ContactBand';
import styles from './HomeSections.module.scss';

const REVEAL = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

interface SectionHeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  action?: ReactNode;
}

function SectionHeader({ id, eyebrow, title, action }: SectionHeaderProps) {
  return (
    <motion.div className={styles.sectionHeader} {...REVEAL}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className={styles.sectionTitle}>
          {title}
        </h2>
      </div>
      {action}
    </motion.div>
  );
}

export interface HomeSectionsProps {
  featuredEvents?: FeaturedEvent[];
  officers?: Officer[];
}

export default function HomeSections({
  featuredEvents = FEATURED_EVENTS,
  officers = EXECUTIVE_BOARD_2026_2027,
}: HomeSectionsProps) {
  return (
    <>
      {/* Impact gauges */}
      <section id="impact" className={styles.sectionAlt} aria-labelledby="impact-heading">
        <div className="container">
          <SectionHeader
            id="impact-heading"
            eyebrow="Impact"
            title="Measured on the field, not in slides"
          />
          <GaugeStats />
        </div>
      </section>

      {/* Field notes photo board */}
      <section className={styles.section} aria-labelledby="moments-heading">
        <div className="container">
          <SectionHeader
            id="moments-heading"
            eyebrow="Field Notes"
            title="Moments that built the chapter"
            action={
              <IndustrialButton href="/activities" variant="ghost" size="lg">
                Full gallery
              </IndustrialButton>
            }
          />
          <MomentsBoard />
        </div>
      </section>

      {/* Centers of interest (chain drive) */}
      <section
        className={`${styles.sectionAlt} ${styles.rippleSection}`}
        aria-labelledby="interests-heading"
      >
        <RippleGrid />
        <div className="container">
          <SectionHeader
            id="interests-heading"
            eyebrow="Our Centers of Interest"
            title="Four stations, one drive chain"
            action={
              <IndustrialButton href="/about" variant="ghost" size="lg">
                About the chapter
              </IndustrialButton>
            }
          />
          <InterestsLine />
        </div>
      </section>

      {/* Recent activities (production log) */}
      <section
        className={`${styles.section} ${styles.rippleSection}`}
        aria-labelledby="activities-heading"
      >
        <RippleGrid />
        <div className="container">
          <SectionHeader
            id="activities-heading"
            eyebrow="Recent Highlights"
            title="From the production log"
            action={
              <IndustrialButton href="/activities" variant="ghost" size="lg">
                All activities
              </IndustrialButton>
            }
          />
          <motion.div {...REVEAL}>
            <RecentLog events={featuredEvents} />
          </motion.div>
        </div>
      </section>

      {/* Flagship: Industrial Bootcamp */}
      <section className={styles.sectionAlt} aria-labelledby="bootcamp-heading">
        <div className="container">
          {/* Reveal on the wrapper; the screwed card inside owns its tilt transform. */}
          <motion.div {...REVEAL}>
            <div className={styles.bootcampCard}>
              <Screws tilt={2.5} size={9} inset={12} />
              <div className={styles.bootcampCopy}>
                <span className={styles.bootcampTag}>
                  <span className={styles.ember} aria-hidden="true" />
                  Our flagship competition
                </span>
                <h2 id="bootcamp-heading" className={styles.bootcampTitle}>
                  Industrial Bootcamp 5.0
                  <span className={styles.bootcampSub}>The Rise of the Phoenix</span>
                </h2>
                <p className={styles.bootcampText}>
                  Student teams, industrial mentors and real manufacturing problem statements,
                  compressed into one weekend of conferences, panels and a 24-hour hackathon.
                </p>
                <dl className={styles.bootcampFacts}>
                  <div>
                    <dt>Editions</dt>
                    <dd>5</dd>
                  </div>
                  <div>
                    <dt>Hackathon</dt>
                    <dd>24h</dd>
                  </div>
                  <div>
                    <dt>Latest</dt>
                    <dd>Feb 2026</dd>
                  </div>
                </dl>
                <IndustrialButton href="/bootcamp" tone="ember" size="lg">
                  Discover Bootcamp
                </IndustrialButton>
              </div>
              <div className={styles.bootcampMedia}>
                <img
                  src={localSized(
                    '/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-logo-transparent.webp',
                    600,
                  )}
                  srcSet={`${localSized('/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-logo-transparent.webp', 600)} 560w, ${localSized('/images/media/bootcamp/2026-02-14_bootcamp-5-0-the-rise-of-the-phoenix/bootcamp-5-0-logo-transparent.webp', 1200)} 1100w`}
                  sizes="(max-width: 767px) 60vw, 340px"
                  alt="Industrial Bootcamp 5.0 — The Rise of the Phoenix logo"
                  width={1327}
                  height={1370}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Executive board (3D orbit) */}
      <section
        className={`${styles.section} ${styles.rippleSection}`}
        aria-labelledby="board-heading"
      >
        <RippleGrid />
        <div className="container">
          <SectionHeader
            id="board-heading"
            eyebrow={`Leadership · Mandate ${CHAPTER_INFO.mandate}`}
            title="Meet the Executive Board"
          />
          <OfficersOrbit officers={officers} fadeColor="#0a0d0c" />
        </div>
      </section>

      {/* Sponsors & partners */}
      <section className={styles.sectionAlt} aria-labelledby="sponsors-heading">
        <div className="container">
          <SectionHeader
            id="sponsors-heading"
            eyebrow="Sponsors & Partners"
            title="Backed by the people who build things"
            action={
              <IndustrialButton href="/contact" variant="ghost" size="lg">
                Become a sponsor
              </IndustrialButton>
            }
          />
        </div>
        <SponsorsMarquee />
      </section>

      {/* Contact */}
      <section className={styles.section} aria-labelledby="contact-heading">
        <div className="container">
          <ContactBand />
        </div>
      </section>
    </>
  );
}
