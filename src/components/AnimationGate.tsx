'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const SELECTOR = 'main section, footer, [data-anim-gate]';

/**
 * Pauses the CSS animations of every section that is off screen.
 *
 * Any running CSS animation keeps the browser producing frames, and each frame
 * re-composites the whole page, so loops far away (hero gears, LEDs, sponsor
 * shine…) made the page busy everywhere. Sections get `data-offscreen` while they
 * are out of view; globals.scss pauses their animations (they resume where they
 * stopped, so nothing visibly jumps). Renders nothing.
 */
export default function AnimationGate() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) target.removeAttribute('data-offscreen');
          else target.setAttribute('data-offscreen', '');
        });
      },
      { rootMargin: '120px 0px' },
    );
    const observed = new Set<Element>();
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
    };
    scan();
    // Sections mounted later (lazy content) are picked up too; batched so frequent
    // DOM updates (typed text, carousels) cost one scan at most per 300 ms.
    let timer = 0;
    const mo = new MutationObserver(() => {
      if (!timer) {
        timer = window.setTimeout(() => {
          timer = 0;
          scan();
        }, 300);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      mo.disconnect();
      io.disconnect();
      observed.forEach((el) => el.removeAttribute('data-offscreen'));
    };
  }, [pathname]);

  return null;
}
