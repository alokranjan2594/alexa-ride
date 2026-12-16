import { ButtonLink } from '@/components/ui/Button/Button';
import { BikeArt } from '@/features/scenery/BikeArt';
import styles from './PartnerPitch.module.css';

export function PartnerPitch() {
  return (
    <div className={styles.pitch}>
      <div className={styles.copy}>
        <h2 className={styles.title}>Own a rental shop? Meet more riders</h2>
        <p className={styles.text}>
          List your bikes, reach travellers planning their next trip, and keep running your business your way.
        </p>
        <ButtonLink href="/partners" variant="dark" size="large">
          See how partners work
        </ButtonLink>
      </div>
      <div className={styles.fleet} aria-hidden="true">
        <BikeArt type="commuter" />
        <BikeArt type="cruiser" />
        <BikeArt type="scooter" />
      </div>
    </div>
  );
}
