import { ButtonLink } from '@/components/ui/Button/Button';
import { PageHero } from '@/components/layout/PageHero/PageHero';
import { Section } from '@/components/ui/Section/Section';
import { site } from '@/config/site';
import { PickupChecklist } from '@/features/booking/PickupChecklist';
import { RideSteps } from '@/features/booking/RideSteps';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'How it works',
  description: 'How to find a bike, send a booking request and pick up from a local rental partner.',
  path: '/how-it-works',
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        city="pushkar"
        bike="scooter"
        title="Less searching, more riding"
        intro="One place to compare local rental shops, instead of calling them one by one."
      />
      <Section tone="pine" title="Four steps to the road">
        <RideSteps />
      </Section>
      <Section title="Check before you leave the shop">
        <PickupChecklist />
      </Section>
      <Section
        tone="milestone"
        title="What you pay"
        intro={`The proposed platform fee is ₹${site.platformFeeRupees} a booking. The rental price, deposit, taxes and extras are set by the rental partner.`}
        action={
          <ButtonLink href="/#search" variant="dark" size="large">
            Find a bike
          </ButtonLink>
        }
      />
    </>
  );
}
