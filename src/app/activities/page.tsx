import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import ActivityReels from '@/components/activities/ActivityReels';
import { getPublicEvents, getPublicGalleryPhotos } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Activities & Industrial Visits',
  description:
    'Explore IEEE IAS INSAT workshops, general assemblies, industrial visits, events and IEEE Day, in photos.',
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
        eyebrow="Activities & visits · Archive"
        title="Chapter"
        accent="Activities."
        description="Workshops, general assemblies, industrial visits, events and IEEE Day: the life of the chapter, in photos."
      />
      <Suspense fallback={null}>
        <ActivityReels events={events} gallery={gallery} />
      </Suspense>
    </main>
  );
}
