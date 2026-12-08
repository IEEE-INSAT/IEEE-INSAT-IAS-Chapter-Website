import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import VisitPasses from '@/components/visits/VisitPasses';
import { getPublicEvents } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Industrial Visits',
  description:
    'IEEE IAS INSAT industrial visits: field immersion in Tunisian plants, production lines and quality labs.',
};

export default async function VisitsPage() {
  const events = await getPublicEvents();

  return (
    <main>
      <PageHeader
        traceAt={0.56}
        eyebrow="Industrial visits · Field immersion"
        title="Industrial"
        accent="Visits."
        description="Every pass is a plant we walked through: production lines, quality labs and automated assembly, seen with the engineers who run them."
      />
      <VisitPasses events={events} />
    </main>
  );
}
