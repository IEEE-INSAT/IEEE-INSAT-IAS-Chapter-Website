import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import ActivitiesExplorer from '@/components/activities/ActivitiesExplorer';
import { getPublicEvents, getPublicGalleryPhotos } from '@/lib/data';

export const metadata = {
  title: 'Activities & Industrial Visits',
  description:
    'Explore IEEE IAS INSAT industrial visits, certified technical workshops, Summer Schools, competitions, and our paginated photo gallery.',
};

export default async function ActivitiesPage() {
  const [events, gallery] = await Promise.all([
    getPublicEvents(),
    getPublicGalleryPhotos(),
  ]);

  return (
    <main>
      <PageHeader
        traceAt={0.34}
        eyebrow="02 / ACTIVITIES & VISITS · ARCHIVE"
        title="Chapter"
        accent="Activities."
        description="Browse our industrial field visits, certified technical workshops, Summer Schools, and competitions — plus our full lazy-loaded chapter photo archive."
      />
      <Suspense fallback={null}>
        <ActivitiesExplorer events={events} gallery={gallery} />
      </Suspense>
    </main>
  );
}
