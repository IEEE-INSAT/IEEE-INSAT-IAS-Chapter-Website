import type { Metadata } from 'next';
import { Cpu, Factory, Network, type LucideIcon } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import AboutIntro from '@/components/about/AboutIntro';
import {
  CHAPTER_INFO,
  CHAPTER_PILLARS,
  CHAPTER_VISION,
} from '@/lib/siteData';
import type { PillarIconName } from '@/types/site';
import styles from './about.module.scss';
import Eyebrow from '@/components/ui/Eyebrow';
import IconPlate from '@/components/ui/IconPlate';
import Screws from '@/components/ui/Screws';

const PILLAR_ICONS: Record<PillarIconName, LucideIcon> = { Factory, Cpu, Network };

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Discover the IEEE Industry Applications Society (IAS) INSAT Student Branch Chapter: who we are, our mission and vision, and what we do.',
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <PageHeader
        traceAt={0.62}
        eyebrow={`About us · Mandate ${CHAPTER_INFO.mandate}`}
        title="Who We"
        accent="Are."
        description="The IEEE Industry Applications Society (IAS) INSAT Student Branch Chapter connects ambitious engineering students with industrial practice through field visits, certified technical training, and global IEEE collaboration."
      />

      {/* Who we are, then mission & vision */}
      <AboutIntro vision={CHAPTER_VISION} />

      {/* What We Do: three cards (visits, training across the four domains, network) */}
      <section className={styles.sectionAlt} aria-labelledby="whatwedo-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <Eyebrow>What We Do</Eyebrow>
              <h2 id="whatwedo-heading" className={styles.sectionTitle}>
                Where Academic Rigor Meets Industrial Practice
              </h2>
            </div>
          </div>

          <div className={styles.pillarsGrid}>
            {CHAPTER_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Cpu;
              return (
                <article key={pillar.number} className={styles.pillarCard}>
                  <Screws tilt={4} />
                  <IconPlate icon={Icon} size={64} iconSize={28} className={styles.pillarIcon} />
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDesc}>{pillar.description}</p>
                  <span className={styles.pillarMeta}>{pillar.metric}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
