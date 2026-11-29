import styles from './PageHeader.module.scss';

export default function PageHeader({ eyebrow, title, accent, description }) {
  return (
    <section className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h1 className={styles.title}>
          {title} {accent && <span className={styles.accent}>{accent}</span>}
        </h1>
        <span className={styles.hairline} aria-hidden="true" />
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </section>
  );
}
