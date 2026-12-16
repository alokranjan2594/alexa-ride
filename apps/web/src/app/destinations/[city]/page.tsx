import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PageHero } from '@/components/layout/PageHero/PageHero';
import { Section } from '@/components/ui/Section/Section';
import { destinations, getDestination } from '@/data/destinations';
import { PickupChecklist } from '@/features/booking/PickupChecklist';
import { DestinationGrid } from '@/features/destinations/DestinationGrid';
import { TripSummary } from '@/features/search/TripSummary';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => destinations.map(({ slug }) => ({ city: slug }));

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const destination = getDestination((await params).city);
  if (!destination) return {};
  return pageMetadata({
    title: `Bike rental in ${destination.name}`,
    description: destination.description,
    path: `/destinations/${destination.slug}`,
  });
}

export default async function CityPage({ params }: CityPageProps) {
  const destination = getDestination((await params).city);
  if (!destination) notFound();
  const { slug, name, tagline, intro } = destination;

  return (
    <>
      <PageHero
        city={slug}
        bike={slug === 'manali' ? 'adventure' : 'scooter'}
        title={`Bike rental in ${name}`}
        intro={`${tagline}.`}
      />
      <Section>
        <div className={styles.columns}>
          <div>
            <h2 className={styles.title}>Before you ride in {name}</h2>
            <p className={styles.intro}>{intro}</p>
            <PickupChecklist />
          </div>
          <Suspense>
            <TripSummary cityName={name} />
          </Suspense>
        </div>
      </Section>
      <Section tone="mist" title="Keep exploring">
        <DestinationGrid except={slug} />
      </Section>
    </>
  );
}
