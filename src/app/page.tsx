import HeroSection from '@/components/home/HeroSection';
import HomeSections from '@/components/home/HomeSections';
import {
  getPublicFeaturedEvents,
  getPublicOfficers,
} from '@/lib/data';

export default async function HomePage() {
  const [featuredEvents, { current: officers }] = await Promise.all([
    getPublicFeaturedEvents(),
    getPublicOfficers(),
  ]);

  return (
    <main>
      <HeroSection />
      <HomeSections
        featuredEvents={featuredEvents}
        officers={officers}
      />
    </main>
  );
}
