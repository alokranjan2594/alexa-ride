import { Accordion } from '@/components/ui/Accordion/Accordion';
import { PageHero } from '@/components/layout/PageHero/PageHero';
import { Section } from '@/components/ui/Section/Section';
import { faqs } from '@/data/faqs';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'FAQs',
  description: 'Answers about prices, documents, rental partners and booking with Alexa Ride.',
  path: '/faqs',
});

export default function FaqsPage() {
  return (
    <>
      <PageHero
        city="manali"
        bike="adventure"
        title="Questions before you go"
        intro="Fees, documents and who you are renting from."
      />
      <Section>
        <Accordion items={faqs} />
      </Section>
    </>
  );
}
