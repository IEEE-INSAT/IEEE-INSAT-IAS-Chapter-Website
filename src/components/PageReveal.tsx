'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Choreographs smooth, staggered section & card reveals on page open and scroll.
 *
 * - Skips the first section in <main> (HeroSection on "/" and PageHeader on inner
 *   pages already run their own staggered entrance).
 * - Above-the-fold sections glide in right after the header (staggered by 110ms).
 * - Below-the-fold sections glide in smoothly as they enter the viewport.
 * - Up to 8 article/card items inside each section cascade in one by one.
 * - Uses CSS transitions (not keyframes) so AnimationGate's [data-offscreen]
 *   animation pause never interferes with reveals.
 */
export default function PageReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section:not(:first-child)')
    );
    if (sections.length === 0) return undefined;

    const trackedItems: HTMLElement[] = [];
    const timers: number[] = [];

    const revealSection = (section: HTMLElement, delayMs: number) => {
      section.style.setProperty('--reveal-delay', `${delayMs}ms`);
      section.setAttribute('data-reveal', 'visible');
    };

    const foldThreshold = window.innerHeight * 0.94;
    const aboveFold: HTMLElement[] = [];
    const belowFold: HTMLElement[] = [];

    sections.forEach((section) => {
      section.setAttribute('data-reveal', 'hidden');

      // Stagger direct cards/articles inside each section (capped at 8 so long grids stay snappy)
      const cards = Array.from(section.querySelectorAll<HTMLElement>('article, [data-reveal-item]')).slice(0, 8);
      cards.forEach((card, idx) => {
        card.setAttribute('data-reveal-card', '');
        card.style.setProperty('--reveal-card-delay', `${90 + idx * 65}ms`);
        trackedItems.push(card);
      });

      const rect = section.getBoundingClientRect();
      if (rect.top < foldThreshold) {
        aboveFold.push(section);
      } else {
        belowFold.push(section);
      }
    });

    // Reveal above-the-fold sections after the next paint, right behind PageHeader
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        aboveFold.forEach((section, idx) => {
          revealSection(section, 260 + idx * 120);
        });
      });
    });

    // Observe below-the-fold sections so they glide in as the user scrolls
    let io: IntersectionObserver | null = null;
    if (belowFold.length > 0 && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          let batchIndex = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            revealSection(el, batchIndex * 90);
            batchIndex += 1;
            io?.unobserve(el);
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
      );
      belowFold.forEach((section) => io?.observe(section));
    } else {
      belowFold.forEach((section, idx) => revealSection(section, 260 + idx * 120));
    }

    // Safety net: ensure above-the-fold sections can never remain hidden
    timers.push(
      window.setTimeout(() => {
        aboveFold.forEach((section) => {
          if (section.getAttribute('data-reveal') !== 'visible') {
            revealSection(section, 0);
          }
        });
      }, 900)
    );

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      timers.forEach((t) => window.clearTimeout(t));
      io?.disconnect();
      sections.forEach((section) => {
        section.removeAttribute('data-reveal');
        section.style.removeProperty('--reveal-delay');
      });
      trackedItems.forEach((card) => {
        card.removeAttribute('data-reveal-card');
        card.style.removeProperty('--reveal-card-delay');
      });
    };
  }, [pathname]);

  return null;
}
