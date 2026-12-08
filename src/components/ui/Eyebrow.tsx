'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import styles from './Eyebrow.module.scss';

// IAS damped sinusoid glyph (same shape as the logo): flat → big peak → trough → small peak → flat.
const WAVE =
  'M1 7 H7 C8.6 7 9.4 1.2 11.2 1.2 C13 1.2 13.6 7 14.8 7 C16 7 16.6 11.4 18.2 11.4 C19.7 11.4 20.3 7 21.4 7 C22.2 7 22.8 4.4 23.8 4.4 C24.7 4.4 25.2 7 26.2 7 H31';

export interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export default function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <span className={`${styles.eyebrow} ${className}`}>
      <svg className={styles.glyph} viewBox="0 0 32 13" aria-hidden="true">
        <motion.path
          d={WAVE}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <span>{children}</span>
    </span>
  );
}
