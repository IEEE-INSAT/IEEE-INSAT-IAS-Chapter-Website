import { ArrowUpRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import ContactForm from '@/components/contact/ContactForm';
import { CHAPTER_INFO } from '@/lib/siteData';
import styles from './contact.module.scss';

export const metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the IEEE IAS INSAT Student Branch Chapter for industrial visits, sponsoring, partnerships, or student membership.',
};

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <PageHeader
        traceAt={0.5}
        eyebrow="05 / CONTACT · INSAT TUNIS"
        title="Get in"
        accent="Touch."
        description="Whether you are an industrial partner interested in hosting a visit or sponsoring Bootcamp, or an INSAT student looking to join IEEE IAS, our executive board is ready to hear from you."
      />

      <section className={styles.section} aria-label="Contact channels and inquiry form">
        <div className="container">
          <div className={styles.layout}>
            <div className={styles.infoCol}>
              <span className={styles.eyebrow}>Direct Channels</span>
              <h2 className={styles.heading}>Chapter Coordinates</h2>

              <dl className={styles.infoList}>
                <div className={styles.infoItem}>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${CHAPTER_INFO.email}`}>{CHAPTER_INFO.email}</a>
                  </dd>
                </div>

                <div className={styles.infoItem}>
                  <dt>Phone</dt>
                  <dd>
                    <a href="tel:+21623541694">{CHAPTER_INFO.phone}</a>
                  </dd>
                </div>

                <div className={styles.infoItem}>
                  <dt>Address</dt>
                  <dd>{CHAPTER_INFO.address}</dd>
                </div>

                <div className={styles.infoItem}>
                  <dt>Student Branch</dt>
                  <dd>
                    <a
                      href={CHAPTER_INFO.sbWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.extLink}
                    >
                      <span>insat.ieee.tn</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>

              <div className={styles.socials}>
                <a
                  href={CHAPTER_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a
                  href={CHAPTER_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a
                  href={CHAPTER_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.formCol}>
              <span className={styles.eyebrow}>Send a Message</span>
              <h2 className={styles.heading}>Write to Our Board</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
