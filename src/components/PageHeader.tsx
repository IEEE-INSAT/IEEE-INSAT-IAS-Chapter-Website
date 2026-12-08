import Eyebrow from '@/components/ui/Eyebrow';
import SignalTrace from '@/components/ui/SignalTrace';
import styles from './PageHeader.module.scss';

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  traceAt?: number;
}

// `traceAt` places the IAS pulse of the looping divider (0–1), so each page differs.
export default function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  traceAt = 0.72,
}: PageHeaderProps) {
  return (
    <section className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {eyebrow && <Eyebrow className={styles.eyebrow}>{eyebrow}</Eyebrow>}
        <h1 className={styles.title}>
          {title} {accent && <span className={styles.accent}>{accent}</span>}
        </h1>
        <span className={styles.hairline} aria-hidden="true" />
        {description && <p className={styles.description}>{description}</p>}
        <SignalTrace tone="soft" at={traceAt} amp={12} period={3.2} className={styles.trace} />
      </div>
    </section>
  );
}
