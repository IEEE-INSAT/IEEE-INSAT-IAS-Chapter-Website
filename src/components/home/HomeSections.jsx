'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Calendar,
  Flame,
  Globe2,
  MapPin,
  Users,
} from 'lucide-react';
import {
  CHAPTER_INFO,
  CHAPTER_PILLARS,
  CHAPTER_STATS,
  EXECUTIVE_BOARD_2026_2027,
  FEATURED_AWARDS,
  FEATURED_EVENTS,
  IEEE_ECOSYSTEM,
} from '@/lib/siteData';
import { resolveImageUrl } from '@/lib/media';
import styles from './HomeSections.module.scss';

const REVEAL = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

function formatDate(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function HomeSections({
  featuredEvents = FEATURED_EVENTS,
  officers = EXECUTIVE_BOARD_2026_2027,
  featuredAwards = FEATURED_AWARDS,
}) {
  return (
    <>
      {/* 1. Impact KPIs */}
      <section id="impact" className={styles.sectionAlt} aria-label="Chapter impact figures">
        <div className="container">
          <motion.div className={styles.statsGrid} {...REVEAL}>
            {CHAPTER_STATS.map((stat) => (
              <article key={stat.label} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <h2 className={styles.statLabel}>{stat.label}</h2>
                <p className={styles.statDetail}>{stat.detail}</p>
              </article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. Core Mission & Numbered Pillars */}
      <section className={styles.section} aria-labelledby="pillars-heading">
        <div className="container">
          <motion.div className={styles.sectionHeader} {...REVEAL}>
            <div>
              <span className={styles.eyebrow}>01 / What We Do</span>
              <h2 id="pillars-heading" className={styles.sectionTitle}>
                Where Academic Rigor Meets Industrial Practice
              </h2>
            </div>
            <Link href="/about" className={styles.inlineLink}>
              <span>About our chapter</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div className={styles.pillarsGrid} {...REVEAL}>
            {CHAPTER_PILLARS.map((pillar) => (
              <article key={pillar.number} className={styles.pillarCard}>
                <div className={styles.pillarTop}>
                  <span className={styles.pillarNum}>{pillar.number}</span>
                  <span className={styles.pillarRule} aria-hidden="true" />
                </div>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarDesc}>{pillar.description}</p>
                <span className={styles.pillarMeta}>{pillar.metric}</span>
              </article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Recent Activities */}
      <section className={styles.sectionAlt} aria-labelledby="activities-heading">
        <div className="container">
          <motion.div className={styles.sectionHeader} {...REVEAL}>
            <div>
              <span className={styles.eyebrow}>02 / Recent Highlights</span>
              <h2 id="activities-heading" className={styles.sectionTitle}>
                Latest Workshops, Visits &amp; Competitions
              </h2>
            </div>
            <Link href="/activities" className={styles.inlineLink}>
              <span>View all activities</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div className={styles.eventsGrid} {...REVEAL}>
            {featuredEvents.map((event) => {
              const imageSrc = resolveImageUrl(event.media, 400);
              return (
                <article key={event.id} className={styles.eventCard}>
                  <div className={styles.eventImageWrap}>
                    {imageSrc && (
                      <img
                        src={imageSrc}
                        alt={event.media.alt}
                        loading="lazy"
                        className={styles.eventImage}
                      />
                    )}
                    <span className={styles.eventBadge}>{event.category}</span>
                  </div>
                  <div className={styles.eventBody}>
                    <div className={styles.eventMeta}>
                      <span>
                        <Calendar size={14} aria-hidden="true" />
                        {formatDate(event.date)}
                      </span>
                      <span>
                        <MapPin size={14} aria-hidden="true" />
                        {event.location}
                      </span>
                    </div>
                    <h3 className={styles.eventTitle}>{event.title}</h3>
                    <p className={styles.eventDesc}>{event.description}</p>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 4. Flagship Spotlight: Industrial Bootcamp */}
      <section className={styles.section} aria-labelledby="bootcamp-heading">
        <div className="container">
          <motion.div className={styles.bootcampCard} {...REVEAL}>
            <div className={styles.bootcampCopy}>
              <span className={styles.bootcampTag}>
                <Flame size={15} aria-hidden="true" />
                Flagship Annual Event
              </span>
              <h2 id="bootcamp-heading" className={styles.bootcampTitle}>
                Industrial Bootcamp 5.0
                <span className={styles.bootcampSub}>The Rise of the Phoenix</span>
              </h2>
              <p className={styles.bootcampText}>
                Our signature engineering competition brings together student teams,
                industrial mentors, and real manufacturing problem statements across
                5 consecutive editions at INSAT.
              </p>
              <div className={styles.bootcampFacts}>
                <span>5 Editions</span>
                <span>Technical Challenges</span>
                <span>Industry Mentors</span>
              </div>
              <Link href="/bootcamp" className={styles.bootcampCta}>
                <span>Discover Bootcamp</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className={styles.bootcampMedia}>
              <img
                src="/images/media/competitions/2025-02-22_bootcamp-4-0-pillars-of-the-future/bootcamp-4-0-pillars-of-the-future_01.webp"
                alt="Winners and participants at the IEEE IAS INSAT Industrial Bootcamp"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Executive Board 2026-2027 */}
      <section className={styles.sectionAlt} aria-labelledby="board-heading">
        <div className="container">
          <motion.div className={styles.sectionHeader} {...REVEAL}>
            <div>
              <span className={styles.eyebrow}>
                03 / Leadership · Mandate {CHAPTER_INFO.mandate}
              </span>
              <h2 id="board-heading" className={styles.sectionTitle}>
                Meet the Executive Board
              </h2>
            </div>
            <Link href="/about#board" className={styles.inlineLink}>
              <Users size={16} aria-hidden="true" />
              <span>Full team &amp; history</span>
            </Link>
          </motion.div>

          <motion.div className={styles.boardGrid} {...REVEAL}>
            {officers.map((officer) => {
              const portraitUrl = resolveImageUrl(officer.media, 400);
              return (
                <article key={officer.id} className={styles.officerCard}>
                  <div className={styles.officerVisual}>
                    {portraitUrl ? (
                      <img
                        src={portraitUrl}
                        alt={officer.media.alt}
                        loading="lazy"
                        className={styles.officerPhoto}
                      />
                    ) : (
                      <div className={styles.officerMonogram} aria-hidden="true">
                        <span>{officer.initials}</span>
                      </div>
                    )}
                    <span className={styles.officerBadge}>{officer.shortRole}</span>
                  </div>
                  <div className={styles.officerInfo}>
                    <h3 className={styles.officerName}>{officer.name}</h3>
                    <p className={styles.officerRole}>{officer.role}</p>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 6. Awards & IEEE Ecosystem */}
      <section className={styles.section} aria-labelledby="ecosystem-heading">
        <div className="container">
          <motion.div className={styles.splitGrid} {...REVEAL}>
            <div className={styles.panel}>
              <span className={styles.eyebrow}>04 / Recognition</span>
              <h2 className={styles.panelTitle}>Internationally Awarded Chapter</h2>
              <ul className={styles.awardsList}>
                {featuredAwards.map((item) => (
                  <li key={`${item.year}-${item.title}`} className={styles.awardItem}>
                    <Award size={18} className={styles.awardIcon} aria-hidden="true" />
                    <div>
                      <strong>{item.title}</strong>
                      <span>
                        {item.year} · {item.scope}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/awards" className={styles.inlineLink}>
                <span>Explore all 16+ awards</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.panel}>
              <span className={styles.eyebrow}>05 / Network</span>
              <h2 id="ecosystem-heading" className={styles.panelTitle}>
                Our IEEE Ecosystem
              </h2>
              <div className={styles.ecosystemList}>
                {IEEE_ECOSYSTEM.map((tier) => (
                  <div key={tier.level} className={styles.ecoItem}>
                    <span className={styles.ecoNum}>{tier.level}</span>
                    <div>
                      <h3>{tier.name}</h3>
                      <p>{tier.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/contact" className={styles.inlineLink}>
                <Globe2 size={16} aria-hidden="true" />
                <span>Partner or get in touch</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
