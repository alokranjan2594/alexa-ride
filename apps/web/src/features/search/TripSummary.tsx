'use client';

import { useSearchParams } from 'next/navigation';
import { ButtonLink } from '@/components/ui/Button/Button';
import { bikes, isBikeType } from '@/data/bikes';
import { describeTrip } from '@/lib/dates';
import styles from './TripSummary.module.css';

/** Shows the trip someone searched for, read from the page address. */
export function TripSummary({ cityName }: { cityName: string }) {
  const params = useSearchParams();
  const trip = describeTrip(params.get('pickup'), params.get('return'));
  const bikeType = params.get('bike');
  const bike = isBikeType(bikeType) ? bikes.find(({ type }) => type === bikeType) : undefined;

  return (
    <aside className={styles.card}>
      <h2 className={styles.title}>{trip ? `Your ${cityName} trip` : `Plan your ${cityName} trip`}</h2>
      {trip ? (
        <dl className={styles.details}>
          <div>
            <dt>Pick up</dt>
            <dd>{trip.from}</dd>
          </div>
          <div>
            <dt>Return</dt>
            <dd>{trip.to}</dd>
          </div>
          <div>
            <dt>Length</dt>
            <dd>{trip.days}</dd>
          </div>
          {bike && (
            <div>
              <dt>Bike</dt>
              <dd>{bike.name}</dd>
            </div>
          )}
        </dl>
      ) : (
        <p>Choose your dates and the kind of bike you want to ride.</p>
      )}
      <p className={styles.note}>
        Live bikes and prices are not connected yet, so we can’t show what is available.
      </p>
      <ButtonLink href="/#search" variant="dark">
        {trip ? 'Change trip' : 'Choose dates'}
      </ButtonLink>
    </aside>
  );
}
