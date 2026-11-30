import { Inter, Playfair_Display, Space_Grotesk, DM_Sans, JetBrains_Mono, Outfit } from 'next/font/google';
import localFont from 'next/font/local';
import ServiceWorkerCleanup from '@/components/ServiceWorkerCleanup';
import AnimationGate from '@/components/AnimationGate';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import IntroSplash from '@/components/intro/IntroSplash';
import './globals.scss';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-nav',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-label',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const sansation = localFont({
  src: '../assets/fonts/Sansation_Regular.ttf',
  weight: '400',
  style: 'normal',
  variable: '--font-sansation',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'IEEE IAS INSAT Student Branch Chapter',
    template: '%s | IEEE IAS INSAT',
  },
  description:
    'Official website of the IEEE Industry Applications Society (IAS) INSAT Student Branch Chapter — linking research to practice.',
  keywords: [
    'IEEE',
    'IAS',
    'INSAT',
    'Industry Applications Society',
    'Tunisia',
    'Engineering',
    'Bootcamp',
    'Industrial Visits',
  ],
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: '#00964D',
};

// Runs before first paint: decides whether the opening sequence plays, so the page
// never flashes before the intro. Once per session; ?intro=1|2 forces a replay.
const INTRO_GATE = `try{var q=new URLSearchParams(location.search).get('intro'),d=document.documentElement;
d.setAttribute('data-intro',q||!(sessionStorage.getItem('ias-intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)?'on':'off')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable} ${dmSans.variable} ${sansation.variable} ${jetbrainsMono.variable} ${outfit.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
      </head>
      <body>
        <ThemeProvider>
          <ServiceWorkerCleanup />
          <AnimationGate />
          <IntroSplash />
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
