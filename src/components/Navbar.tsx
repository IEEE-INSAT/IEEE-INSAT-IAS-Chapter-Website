'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import type { CSSVars } from '@/types/site';
import styles from './Navbar.module.scss';

interface SteamPuff {
  delay: string;
  size: number;
  driftX: string;
  driftY: string;
  scaleEnd: number;
  spin: string;
  shape: string;
}

interface Ember {
  left: string;
  delay: string;
  drift: string;
  size: number;
}

// Staggered smoke puffs over a 3.2s loop. Sizes, shapes and wind drift vary so the
// plume reads as real smoke (rising, widening, bending with the wind) instead of bubbles.
const STEAM_PUFFS: SteamPuff[] = [
  { delay: '0.30s', size: 11, driftX: '-26px', driftY: '-17px', scaleEnd: 2.0, spin: '40deg', shape: '58% 42% 55% 45%' },
  { delay: '0.65s', size: 14, driftX: '-36px', driftY: '-21px', scaleEnd: 2.3, spin: '-30deg', shape: '45% 55% 40% 60%' },
  { delay: '1.00s', size: 10, driftX: '-22px', driftY: '-15px', scaleEnd: 1.8, spin: '55deg', shape: '60% 40% 50% 50%' },
  { delay: '1.35s', size: 15, driftX: '-40px', driftY: '-22px', scaleEnd: 2.4, spin: '-45deg', shape: '50% 50% 62% 38%' },
  { delay: '1.70s', size: 12, driftX: '-30px', driftY: '-18px', scaleEnd: 2.1, spin: '25deg', shape: '42% 58% 48% 52%' },
  { delay: '2.05s', size: 13, driftX: '-34px', driftY: '-20px', scaleEnd: 2.2, spin: '-20deg', shape: '55% 45% 42% 58%' },
  { delay: '2.40s', size: 10, driftX: '-24px', driftY: '-16px', scaleEnd: 1.9, spin: '35deg', shape: '48% 52% 58% 42%' },
  { delay: '2.75s', size: 14, driftX: '-38px', driftY: '-21px', scaleEnd: 2.3, spin: '-50deg', shape: '62% 38% 46% 54%' },
];

// Phoenix embers for the Bootcamp button (rise from the bottom edge on hover).
const EMBERS: Ember[] = [
  { left: '14%', delay: '0s', drift: '-6px', size: 3 },
  { left: '32%', delay: '0.45s', drift: '5px', size: 2 },
  { left: '50%', delay: '0.2s', drift: '-3px', size: 3 },
  { left: '68%', delay: '0.7s', drift: '6px', size: 2 },
  { left: '86%', delay: '0.35s', drift: '-5px', size: 3 },
];

function VisitsSmokestack({ puffsRunning }: { puffsRunning: boolean }) {
  return (
    <span className={styles.smokestack} aria-hidden="true">
      <span className={styles.plumeEmitter}>
        {puffsRunning &&
          STEAM_PUFFS.map((puff, index) => (
            <span
              key={index}
              className={styles.steamPuff}
              style={
                {
                  animationDelay: puff.delay,
                  width: `${puff.size}px`,
                  height: `${puff.size}px`,
                  borderRadius: puff.shape,
                  '--drift-x': puff.driftX,
                  '--drift-y': puff.driftY,
                  '--scale-end': puff.scaleEnd,
                  '--spin': puff.spin,
                } as CSSVars
              }
            />
          ))}
      </span>

      <span className={styles.heatGlow} />
      <svg
        className={styles.chimneySvg}
        viewBox="0 0 24 22"
        width="24"
        height="22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ias-smokestack-visits" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#15925a" />
            <stop offset="100%" stopColor="#0e7444" />
          </linearGradient>
          {/* cylindrical shading: dark edges, soft highlight left of centre */}
          <linearGradient id="ias-smokestack-shade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
            <stop offset="38%" stopColor="rgba(255,255,255,0.14)" />
            <stop offset="62%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.38)" />
          </linearGradient>
        </defs>

        <path
          d="M1 22 C6.8 22 8.2 19.2 8.6 15.5 L9.5 1.8 C9.55 1.1 10.0 0.8 10.6 0.8 H13.4 C14.0 0.8 14.45 1.1 14.5 1.8 L15.4 15.5 C15.8 19.2 17.2 22 23 22 Z"
          fill="url(#ias-smokestack-visits)"
        />
        <path
          d="M8.6 15.5 L9.5 1.8 C9.55 1.1 10.0 0.8 10.6 0.8 H13.4 C14.0 0.8 14.45 1.1 14.5 1.8 L15.4 15.5 Z"
          fill="url(#ias-smokestack-shade)"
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
  const [visitsHover, setVisitsHover] = useState(false);

  const category = searchParams?.get('category') || '';
  const isHome = pathname === '/';
  const isAbout = pathname === '/about' || pathname.startsWith('/about/');
  // Industrial visits have their own page (/visits); the old filtered URL still counts.
  const isVisits =
    pathname === '/visits' ||
    pathname.startsWith('/visits/') ||
    (pathname === '/activities' && category === 'industrial-visits');
  const isActivities =
    (pathname === '/activities' || pathname.startsWith('/activities/')) && !isVisits;
  const isBootcamp = pathname === '/bootcamp' || pathname.startsWith('/bootcamp/');

  // Keep puffs mounted briefly on exit so .plumeEmitter can fade them out smoothly (0ms -> 150ms)
  const smoking = isVisits || visitsHover;
  useEffect(() => {
    if (smoking) {
      setPuffsRunning(true);
      return undefined;
    }
    const timer = setTimeout(() => setPuffsRunning(false), 180);
    return () => clearTimeout(timer);
  }, [smoking]);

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
    const onKeyDown = (event: KeyboardEvent) => {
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
              data-intro-target="nav"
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
            <span className={styles.embers} aria-hidden="true">
              {EMBERS.map((ember, index) => (
                <span
                  key={index}
                  className={styles.ember}
                  style={
                    {
                      left: ember.left,
                      width: `${ember.size}px`,
                      height: `${ember.size}px`,
                      animationDelay: ember.delay,
                      '--drift': ember.drift,
                    } as CSSVars
                  }
                />
              ))}
            </span>
            <span className={styles.bootcampLabel}>Bootcamp</span>
          </Link>

          {/* Visits button with Effect 1 3-stage bottom-to-top fill -> chimney -> smoke */}
          <Link
            href="/visits"
            className={`${styles.visitsBtn} ${isVisits ? styles.isActive : ''}`}
            aria-current={isVisits ? 'page' : undefined}
            onMouseEnter={() => setVisitsHover(true)}
            onMouseLeave={() => setVisitsHover(false)}
            onFocus={() => setVisitsHover(true)}
            onBlur={() => setVisitsHover(false)}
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
            href="/visits"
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
