import { PARTNERS, SPONSORS } from '@/lib/siteData';
import type { CSSVars, SponsorItem } from '@/types/site';
import styles from './SponsorsMarquee.module.scss';

const SRC = (file: string, white: boolean): string =>
  `/images/sponsors/${file}${white ? '-blanc' : ''}.webp`;

interface ShineLogoProps {
  item: SponsorItem;
  index: number;
}

// White logo with a light sweep clipped to the logo's own shape (CSS mask),
// halo like the navbar logos, and the original colours on hover.
function ShineLogo({ item, index }: ShineLogoProps) {
  const white = SRC(item.file, true);
  return (
    <figure className={styles.item} style={{ '--i': index } as CSSVars}>
      <span className={styles.logoBox}>
        {/* sizing + accessible image */}
        <img
          src={white}
          alt={item.name}
          width={item.width}
          height={item.height}
          className={styles.sizer}
          loading="lazy"
          decoding="async"
        />
        <span
          className={styles.shine}
          style={{ WebkitMaskImage: `url(${white})`, maskImage: `url(${white})` }}
          aria-hidden="true"
        />
        <img
          src={SRC(item.file, false)}
          alt=""
          width={item.width}
          height={item.height}
          className={styles.color}
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
      </span>
      {!item.hideName && <figcaption className={styles.name}>{item.name}</figcaption>}
    </figure>
  );
}

export default function SponsorsMarquee() {
  return (
    <div className={styles.wrap}>
      <div className={styles.viewport}>
        <div className={styles.track}>
          <div className={styles.group}>
            {SPONSORS.map((s, i) => (
              <ShineLogo key={s.id} item={s} index={i} />
            ))}
          </div>
          {/* Seamless loop copy, hidden from assistive tech */}
          <div className={`${styles.group} ${styles.clone}`} aria-hidden="true">
            {SPONSORS.map((s, i) => (
              <ShineLogo key={`${s.id}-clone`} item={s} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className={styles.partners}>
        <span className={styles.partnersLabel}>In partnership with</span>
        <div className={styles.partnersRow}>
          {PARTNERS.map((p, i) => (
            <ShineLogo key={p.id} item={p} index={i * 3} />
          ))}
        </div>
      </div>
    </div>
  );
}
