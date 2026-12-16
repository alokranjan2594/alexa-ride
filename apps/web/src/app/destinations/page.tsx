import { PageHero } from '@/components/layout/PageHero/PageHero';
import { Section } from '@/components/ui/Section/Section';
import { BikeChooser } from '@/features/bikes/BikeChooser';
import { DestinationGrid } from '@/features/destinations/DestinationGrid';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Bike rental destinations in India',
  description: 'Explore bike and scooter rentals in Manali, Rishikesh, Udaipur and Pushkar.',
  path: '/destinations',
});

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        city="rishikesh"
        bike="commuter"
        title="Where will you ride?"
        intro="Mountains, rivers, lakes or desert. Start with the place, then find the bike."
      />
      <Section tone="mist">
        <DestinationGrid />
      </Section>
      <Section title="Match the bike to the road">
        <BikeChooser />
      </Section>
    </>
  );
}
