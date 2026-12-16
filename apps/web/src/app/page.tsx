import { Accordion } from '@/components/ui/Accordion/Accordion';
import { ButtonLink } from '@/components/ui/Button/Button';
import { Section } from '@/components/ui/Section/Section';
import { site } from '@/config/site';
import { faqs } from '@/data/faqs';
import { BikeChooser } from '@/features/bikes/BikeChooser';
import { RideSteps } from '@/features/booking/RideSteps';
import { DestinationGrid } from '@/features/destinations/DestinationGrid';
import { Hero } from '@/features/home/Hero';
import { PartnerPitch } from '@/features/partners/PartnerPitch';
import { pageMetadata } from '@/lib/seo';

export const metadata = {
  ...pageMetadata({
    title: `${site.name} | Bike rentals in India’s top travel towns`,
    description: site.description,
    path: '/',
  }),
  title: { absolute: `${site.name} | Bike rentals in India’s top travel towns` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Section tone="mist" title="Pick your next stop" intro="Four towns that are better on two wheels.">
        <DestinationGrid />
      </Section>
      <Section title="Match the bike to the road">
        <BikeChooser />
      </Section>
      <Section
        tone="pine"
        title="From search to starter"
        action={<ButtonLink href="/how-it-works">How it works</ButtonLink>}
      >
        <RideSteps />
      </Section>
      <Section tone="milestone">
        <PartnerPitch />
      </Section>
      <Section
        title="Good to know"
        action={
          <ButtonLink href="/faqs" variant="dark">
            All FAQs
          </ButtonLink>
        }
      >
        <Accordion items={faqs.slice(0, 4)} />
      </Section>
    </>
  );
}
