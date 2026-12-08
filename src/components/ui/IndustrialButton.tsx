import type { AnchorHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import styles from './IndustrialButton.module.scss';

export interface IndustrialButtonProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  tone?: 'green' | 'ember';
  size?: 'md' | 'lg';
  external?: boolean;
  icon?: boolean;
  className?: string;
}

/**
 * Site-wide button: a machined steel body with a liquid tank inside.
 *  - primary: the tank already shows a level at rest (like a gauge glass) and fills on hover.
 *  - ghost:   the tank is empty at rest and fills on hover.
 *  - tone="ember": orange liquid, used for the Bootcamp (phoenix) identity.
 * A few bubbles rise while the tank fills; the arrow is ejected and reloaded.
 */
export default function IndustrialButton({
  href,
  children,
  variant = 'primary',
  tone = 'green',
  size = 'md',
  external = false,
  icon = true,
  className = '',
  ...rest
}: IndustrialButtonProps) {
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const classes = [
    styles.btn,
    styles[variant],
    tone === 'ember' ? styles.ember : '',
    size === 'lg' ? styles.lg : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      <span className={styles.tank} aria-hidden="true">
        <span className={styles.liquid}>
          <svg className={styles.surface} viewBox="0 0 120 10" preserveAspectRatio="none">
            <path className={styles.surfaceFill} d="M0 5 Q15 0 30 5 T60 5 T90 5 T120 5 V10 H0 Z" />
            <path className={styles.surfaceCrest} d="M0 5 Q15 0 30 5 T60 5 T90 5 T120 5" />
          </svg>
          <span className={`${styles.bubble} ${styles.b1}`} />
          <span className={`${styles.bubble} ${styles.b2}`} />
          <span className={`${styles.bubble} ${styles.b3}`} />
        </span>
      </span>
      <span className={styles.label}>{children}</span>
      {icon && (
        <span className={styles.iconSlot} aria-hidden="true">
          <Arrow size={size === 'lg' ? 24 : 16} className={styles.iconOut} />
          <Arrow size={size === 'lg' ? 24 : 16} className={styles.iconIn} />
        </span>
      )}
    </>
  );

  if (external) {
    const newTab = !/^(mailto|tel):/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}
