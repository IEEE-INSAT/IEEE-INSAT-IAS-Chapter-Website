'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.scss';

// 6 staggered steam puffs starting at 0.42s, spaced every 0.42s over a 2.5s loop
const STEAM_PUFFS = [
  { delay: '0.42s', driftX: '-14px', driftY: '-26px', scaleEnd: 1.55 },
  { delay: '0.84s', driftX: '-20px', driftY: '-31px', scaleEnd: 1.75 },
  { delay: '1.26s', driftX: '-11px', driftY: '-24px', scaleEnd: 1.45 },
  { delay: '1.68s', driftX: '-23px', driftY: '-33px', scaleEnd: 1.85 },
  { delay: '2.10s', driftX: '-16px', driftY: '-28px', scaleEnd: 1.6 },
  { delay: '2.52s', driftX: '-19px', driftY: '-30px', scaleEnd: 1.7 },
];

function VisitsSmokestack({ puffsRunning }) {
  return (
    <span className={styles.smokestack} aria-hidden="true">
      <span className={styles.plumeEmitter}>
        {puffsRunning &&
          STEAM_PUFFS.map((puff, index) => (
            <span
              key={index}
              className={styles.steamPuff}
              style={{
                animationDelay: puff.delay,
                '--drift-x': puff.driftX,
                '--drift-y': puff.driftY,
                '--scale-end': puff.scaleEnd,
              }}
            />
          ))}
      </span>

      <svg
        className={styles.chimneySvg}
        viewBox="0 0 24 22"
        width="24"
        height="22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ias-smokestack-visits" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#006634" />
            <stop offset="38%" stopColor="#00964D" />
            <stop offset="68%" stopColor="#19b869" />
            <stop offset="100%" stopColor="#00733b" />
          </linearGradient>
        </defs>

        <path
          d="M1 22 C6.8 22 8.2 19.2 8.6 15.5 L9.5 1.8 C9.55 1.1 10.0 0.8 10.6 0.8 H13.4 C14.0 0.8 14.45 1.1 14.5 1.8 L15.4 15.5 C15.8 19.2 17.2 22 23 22 Z"
          fill="url(#ias-smokestack-visits)"
        />
        <rect x="9.35" y="1.0" width="5.3" height="1.3" rx="0.65" fill="#062214" />
        <rect x="9.05" y="5.4" width="5.9" height="1.1" rx="0.55" fill="rgba(220, 236, 228, 0.34)" />
        <rect x="8.8" y="9.8" width="6.4" height="1.1" rx="0.55" fill="rgba(220, 236, 228, 0.28)" />
      </svg>
    </span>
  );
}

// Small IAS damped sinusoid active indicator mirroring the official IAS logo:
// big first peak -> deep trough -> smaller second peak -> returns cleanly to 0
function ActiveSinusoid() {
  return (
    <span className={styles.activeWave} aria-hidden="true">
      <svg
        viewBox="0 0 40 15"
        width="38"
        height="14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="2"
          y1="8.2"
          x2="38"
          y2="8.2"
          stroke="rgba(0, 150, 77, 0.45)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          className={styles.waveStroke}
          d="M2 8.2 H9.2 C11.0 8.2 12.2 1.3 14.5 1.3 C16.8 1.3 17.8 8.2 19.4 8.2 C21.0 8.2 21.8 13.4 23.8 13.4 C25.7 13.4 26.6 8.2 28.0 8.2 C29.0 8.2 29.8 4.8 31.1 4.8 C32.3 4.8 33.0 8.2 34.4 8.2 H38"
          stroke="#00964D"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function NavbarContent() {
  const pathname = usePathname() || '/';
  const searchParams = useSearchParams();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [puffsRunning, setPuffsRunning] = useState(false);

  const category = searchParams?.get('category') || '';
  const isHome = pathname === '/';
  const isAbout = pathname === '/about' || pathname.startsWith('/about/');
  const isVisits = pathname === '/activities' && category === 'industrial-visits';
  const isActivities =
    (pathname === '/activities' || pathname.startsWith('/activities/')) && !isVisits;
  const isBootcamp = pathname === '/bootcamp' || pathname.startsWith('/bootcamp/');

  // Keep puffs mounted briefly on exit so .plumeEmitter can fade them out smoothly (0ms -> 150ms)
  useEffect(() => {
    if (isVisits) {
      setPuffsRunning(true);
      return;
    }
    const timer = setTimeout(() => setPuffsRunning(false), 180);
    return () => clearTimeout(timer);
  }, [isVisits]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, category]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Left logo group: IEEE INSAT Student Branch logo + divider + IEEE IAS INSAT logo */}
        <div className={styles.brandGroup}>
          <Link href="/" className={styles.brandLink} aria-label="IEEE INSAT Student Branch">
            <img
              src="/images/logos/insat-sb-v2.webp"
              alt="INSAT IEEE Student Branch"
              className={styles.insatLogo}
              width={166}
              height={46}
            />
          </Link>

          <span className={styles.brandDivider} aria-hidden="true" />

          <Link href="/" className={styles.brandLink} aria-label="IEEE IAS INSAT Home">
            <img
              src="/images/logos/ias-insat-white-v2.webp"
              alt="IEEE IAS INSAT"
              className={styles.iasLogo}
              width={150}
              height={118}
            />
          </Link>
        </div>

        {/* Right-aligned desktop navigation */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <Link
            href="/"
            className={`${styles.navLink} ${isHome ? styles.active : ''}`}
            aria-current={isHome ? 'page' : undefined}
          >
            <span>Home</span>
            {isHome && <ActiveSinusoid />}
          </Link>

          <Link
            href="/about"
            className={`${styles.navLink} ${isAbout ? styles.active : ''}`}
            aria-current={isAbout ? 'page' : undefined}
          >
            <span>About Us</span>
            {isAbout && <ActiveSinusoid />}
          </Link>

          <Link
            href="/activities"
            className={`${styles.navLink} ${isActivities ? styles.active : ''}`}
            aria-current={isActivities ? 'page' : undefined}
          >
            <span>Activities</span>
            {isActivities && <ActiveSinusoid />}
          </Link>

          {/* Clean dark ghost pill for Bootcamp (NO chimney, NO solid green fill) */}
          <Link
            href="/bootcamp"
            className={`${styles.bootcampPill} ${isBootcamp ? styles.bootcampActive : ''}`}
            aria-current={isBootcamp ? 'page' : undefined}
          >
            Bootcamp
          </Link>

          {/* Visits button with Effect 1 3-stage bottom-to-top fill -> chimney -> smoke */}
          <Link
            href="/activities?category=industrial-visits"
            className={`${styles.visitsBtn} ${isVisits ? styles.isActive : ''}`}
            aria-current={isVisits ? 'page' : undefined}
          >
            <span className={styles.fillClip} aria-hidden="true">
              <span className={styles.fillLayer} />
            </span>
            <VisitsSmokestack puffsRunning={puffsRunning} />
            <span className={styles.visitsLabel}>Visits</span>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={styles.menuButton}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="ias-mobile-menu"
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile dark glass dropdown drawer (< 768px) */}
      <div
        id="ias-mobile-menu"
        className={`${styles.mobileDrawer} ${menuOpen ? styles.drawerOpen : ''}`}
      >
        <nav className={`container ${styles.mobileNav}`} aria-label="Main navigation">
          <Link
            href="/"
            className={`${styles.mobileLink} ${isHome ? styles.mobileActive : ''}`}
            aria-current={isHome ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span>Home</span>
          </Link>
          <Link
            href="/about"
            className={`${styles.mobileLink} ${isAbout ? styles.mobileActive : ''}`}
            aria-current={isAbout ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span>About Us</span>
          </Link>
          <Link
            href="/activities"
            className={`${styles.mobileLink} ${isActivities ? styles.mobileActive : ''}`}
            aria-current={isActivities ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            <span>Activities</span>
          </Link>
          <Link
            href="/bootcamp"
            className={`${styles.mobileBootcamp} ${isBootcamp ? styles.bootcampActive : ''}`}
            aria-current={isBootcamp ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Bootcamp
          </Link>
          <Link
            href="/activities?category=industrial-visits"
            className={`${styles.mobileVisits} ${isVisits ? styles.mobileVisitsActive : ''}`}
            aria-current={isVisits ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Industrial Visits
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<header className={styles.header} />}>
      <NavbarContent />
    </Suspense>
  );
}
