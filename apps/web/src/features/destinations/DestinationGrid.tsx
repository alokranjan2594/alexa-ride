import { type CitySlug, destinations } from '@/data/destinations';
import { DestinationCard } from './DestinationCard';
import styles from './DestinationGrid.module.css';

/** Every city, or every other city when one is left out. */
export function DestinationGrid({ except }: { except?: CitySlug }) {
  const shown = destinations.filter(({ slug }) => slug !== except);
  return (
    <ul className={styles.grid}>
      {shown.map((destination) => (
        <li key={destination.slug}>
          <DestinationCard {...destination} />
        </li>
      ))}
    </ul>
  );
}
