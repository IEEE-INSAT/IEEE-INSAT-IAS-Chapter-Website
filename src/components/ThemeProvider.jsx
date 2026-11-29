'use client';

import { MotionConfig } from 'motion/react';

export function ThemeProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
