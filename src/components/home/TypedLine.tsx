'use client';

import { useEffect, useState } from 'react';
import styles from './TypedLine.module.scss';

type TypingPhase = 'idle' | 'typing' | 'holding' | 'deleting';

export interface TypedLineProps {
  prefix: string;
  words: string[];
  play?: boolean;
}

/**
 * A fixed lead-in followed by a word that types itself, rests, erases and moves
 * on to the next one. Screen readers get the full sentence with every word, once.
 */
export default function TypedLine({ prefix, words, play = true }: TypedLineProps) {
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<TypingPhase>('idle');

  useEffect(() => {
    if (!play || !words.length) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return undefined;
    }

    let timer = 0;
    let index = 0;
    let shown = 0;
    let cancelled = false;
    const wait = (ms: number, fn: () => void) => {
      timer = window.setTimeout(() => !cancelled && fn(), ms);
    };

    const type = () => {
      const word = words[index];
      setPhase('typing');
      shown += 1;
      setText(word.slice(0, shown));
      if (shown < word.length) {
        // a touch slower after spaces, a touch of jitter everywhere
        const extra = word[shown - 1] === ' ' ? 90 : 0;
        wait(52 + Math.random() * 46 + extra, type);
      } else {
        setPhase('holding');
        wait(2100, erase);
      }
    };

    const erase = () => {
      setPhase('deleting');
      shown -= 1;
      setText(words[index].slice(0, shown));
      if (shown > 0) {
        wait(26 + Math.random() * 14, erase);
      } else {
        index = (index + 1) % words.length;
        setPhase('idle');
        wait(380, type);
      }
    };

    wait(420, type);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [play, words]);

  return (
    <p className={styles.line}>
      <span className={styles.srOnly}>
        {prefix} {words.join(', ')}.
      </span>
      <span aria-hidden="true">
        <span className={styles.prefix}>{prefix}</span>{' '}
        <span className={styles.word}>{text}</span>
        <span
          className={`${styles.caret} ${phase === 'typing' || phase === 'deleting' ? styles.busy : ''}`}
        />
      </span>
    </p>
  );
}
