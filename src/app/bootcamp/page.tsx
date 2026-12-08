import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import BootcampShowcase from '@/components/bootcamp/BootcampShowcase';
import { BOOTCAMP_EDITIONS } from '@/lib/siteData';

export const metadata: Metadata = {
  title: 'Industrial Bootcamp',
  description:
    'The flagship annual engineering hackathon and industrial challenge organized by the IEEE IAS INSAT Student Branch Chapter — 5 editions strong.',
};

export default function BootcampPage() {
  return (
    <main>
      <PageHeader
        traceAt={0.8}
        eyebrow="Flagship challenge · 5 editions"
        title="Industrial"
        accent="Bootcamp."
        description="Our signature annual hackathon and engineering summit at INSAT — uniting student teams, technical experts, and Tunisian industrial leaders around real manufacturing challenges."
      />
      <BootcampShowcase editions={BOOTCAMP_EDITIONS} />
    </main>
  );
}
