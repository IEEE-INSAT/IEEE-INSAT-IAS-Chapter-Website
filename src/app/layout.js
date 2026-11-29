import { Inter, Playfair_Display, Space_Grotesk, DM_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import ServiceWorkerCleanup from '@/components/ServiceWorkerCleanup';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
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

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${inter.variable} ${playfair.variable} ${spaceGrotesk.variable} ${dmSans.variable} ${sansation.variable}`}
    >
      <body>
        <ThemeProvider>
          <ServiceWorkerCleanup />
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
