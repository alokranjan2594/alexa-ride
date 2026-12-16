import { bookingSteps } from '@/data/steps';
import { BikeArt } from '@/features/scenery/BikeArt';
import styles from './RideSteps.module.css';

/** The booking steps along a road. The bike rides past them as the page scrolls. */
export function RideSteps() {
  return (
    <div className={styles.ride}>
      <div className={styles.road} aria-hidden="true">
        <div className={styles.runner}>
          <BikeArt type="scooter" rider className={styles.bike} />
        </div>
      </div>
      <ol className={styles.steps}>
        {bookingSteps.map(({ title, description }, index) => (
          <li key={title} className={styles.step}>
            <span className={styles.stone} aria-hidden="true">
              {index + 1}
            </span>
            <h3 className={styles.title}>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
