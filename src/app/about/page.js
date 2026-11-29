import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import {
  CHAPTER_INFO,
  CHAPTER_TIMELINE,
  IEEE_ECOSYSTEM,
  TECHNICAL_DOMAINS,
} from '@/lib/siteData';
import { getPublicOfficers } from '@/lib/data';
import { resolveImageUrl } from '@/lib/media';
import styles from './about.module.scss';

export const metadata = {
  title: 'About Us',
  description:
    'Discover the IEEE Industry Applications Society (IAS) INSAT Student Branch Chapter, our technical domains, chapter history, and the 2026–2027 Executive Board.',
};

export default async function AboutPage() {
  const { current: currentBoard, previous: previousBoard } = await getPublicOfficers();

  return (
    <main className={styles.page}>
      <PageHeader
        eyebrow={`01 / ABOUT US · MANDATE ${CHAPTER_INFO.mandate}`}
        title="Who We"
        accent="Are."
        description="The IEEE Industry Applications Society (IAS) INSAT Student Branch Chapter connects ambitious engineering students with industrial practice through field visits, certified technical training, and global IEEE collaboration."
      />

      {/* Mission & Technical Domains */}
      <section className={styles.section} aria-labelledby="mission-heading">
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionLead}>
              <span className={styles.eyebrow}>Our Mission</span>
              <h2 id="mission-heading" className={styles.sectionTitle}>
                Linking Research To Industrial Practice
              </h2>
              <p className={styles.paragraph}>
                Industry Applications Society is one of 39 technical societies of IEEE,
                representing nearly 10,000 members across more than 100 chapters worldwide.
                IAS enriches both its individual members and the industry as a whole through
                the sharing of practical, industry-driven engineering solutions.
              </p>
              <p className={styles.paragraph}>
                At INSAT Tunis, our Student Branch Chapter prepares future engineers beyond
                the classroom — placing students directly on factory floors, inside quality
                and automation labs, and on international IEEE competition stages.
              </p>
            </div>

            <div className={styles.domainsGrid}>
              {TECHNICAL_DOMAINS.map((domain) => (
                <article key={domain.code} className={styles.domainCard}>
                  <span className={styles.domainCode}>{domain.code}</span>
                  <h3 className={styles.domainTitle}>{domain.title}</h3>
                  <p className={styles.domainDesc}>{domain.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Executive Board 2026-2027 */}
      <section id="board" className={styles.sectionAlt} aria-labelledby="board-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>Leadership · Mandate {CHAPTER_INFO.mandate}</span>
              <h2 id="board-heading" className={styles.sectionTitle}>
                Executive Board {CHAPTER_INFO.mandate}
              </h2>
            </div>
            <p className={styles.headerNote}>
              Seven student leaders steering technical training, industrial visits,
              membership growth, and flagship events at INSAT.
            </p>
          </div>

          <div className={styles.boardGrid}>
            {currentBoard.map((officer) => {
              const src = resolveImageUrl(officer.media, 400);
              return (
                <article key={officer.id} className={styles.officerCard}>
                  <div className={styles.officerFrame}>
                    {src ? (
                      <img
                        src={src}
                        alt={officer.media.alt}
                        loading="lazy"
                        className={styles.officerPhoto}
                      />
                    ) : (
                      <div className={styles.officerFallback} aria-hidden="true">
                        {officer.initials}
                      </div>
                    )}
                  </div>
                  <div className={styles.officerMeta}>
                    <span className={styles.officerCode}>{officer.shortRole}</span>
                    <h3 className={styles.officerName}>{officer.name}</h3>
                    <p className={styles.officerRole}>{officer.role}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Previous Board Legacy (2025-2026) */}
          <div className={styles.legacyBox}>
            <div className={styles.legacyHeader}>
              <span className={styles.eyebrow}>Past Leadership</span>
              <h3 className={styles.legacyTitle}>Executive Board 2025–2026</h3>
            </div>
            <ul className={styles.legacyList}>
              {previousBoard.map((member) => (
                <li key={member.name} className={styles.legacyItem}>
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Journey Through Years + IEEE Ecosystem */}
      <section className={styles.section} aria-labelledby="timeline-heading">
        <div className="container">
          <div className={styles.splitLayout}>
            <div>
              <span className={styles.eyebrow}>Chapter History</span>
              <h2 id="timeline-heading" className={styles.sectionTitle}>
                Journey Through the Years
              </h2>
              <ol className={styles.timeline}>
                {CHAPTER_TIMELINE.map((milestone) => (
                  <li key={milestone.year} className={styles.timelineItem}>
                    <span className={styles.timelineYear}>{milestone.year}</span>
                    <div className={styles.timelineBody}>
                      <h3>{milestone.title}</h3>
                      <p>{milestone.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className={styles.ecoColumn}>
              <span className={styles.eyebrow}>Our Network</span>
              <h2 className={styles.sectionTitle}>IEEE Ecosystem</h2>
              <div className={styles.ecoStack}>
                {IEEE_ECOSYSTEM.map((tier) => (
                  <div key={tier.level} className={styles.ecoRow}>
                    <span className={styles.ecoNum}>{tier.level}</span>
                    <div>
                      <h3>{tier.name}</h3>
                      <p>{tier.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.actionLinks}>
                <a
                  href={CHAPTER_INFO.sbWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.outlineLink}
                >
                  <span>Visit IEEE INSAT SB</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Link href="/contact" className={styles.primaryLink}>
                  <span>Partner with us</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
