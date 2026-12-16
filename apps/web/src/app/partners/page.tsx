import { PageHero } from '@/components/layout/PageHero/PageHero';
import { Section } from '@/components/ui/Section/Section';
import { PartnerForm } from '@/features/partners/PartnerForm';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export const metadata = pageMetadata({
  title: 'For rental partners',
  description: 'List your bikes on Alexa Ride and reach travellers planning their next trip.',
  path: '/partners',
});

const benefits = [
  {
    title: 'Keep your own fleet',
    text: 'Your bikes, your staff and your shop stay yours. We bring the travellers.',
  },
  {
    title: 'Set your own terms',
    text: 'You choose the prices, deposits and conditions, and riders see them before they ask.',
  },
  {
    title: 'You approve each booking',
    text: 'Requests come to you first. Accept the ones that work and decline the rest.',
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        city="udaipur"
        bike="cruiser"
        title="Your bikes, more riders"
        intro="Get your rental business in front of travellers before they reach town."
      />
      <Section title="Made for local rental shops">
        <ul className={styles.benefits}>
          {benefits.map(({ title, text }) => (
            <li key={title}>
              <h3 className={styles.title}>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="pine" title="Be there when we launch" intro="Registration opens soon. This is a preview of the form, and nothing is saved yet.">
        <PartnerForm />
      </Section>
    </>
  );
}
