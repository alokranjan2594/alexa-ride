'use client';

import { useState } from 'react';
import { type BikeType, bikes } from '@/data/bikes';
import { BikeArt } from '@/features/scenery/BikeArt';
import styles from './BikeChooser.module.css';

export function BikeChooser() {
  const [type, setType] = useState<BikeType>('scooter');

  return (
    <div className={styles.chooser}>
      <fieldset className={styles.options}>
        <legend className={styles.legend}>Kinds of bike</legend>
        {bikes.map((bike) => (
          <label key={bike.type} className={styles.option}>
            <input
              type="radio"
              name="bike-type"
              className={styles.radio}
              checked={bike.type === type}
              onChange={() => setType(bike.type)}
            />
            <span className={styles.name}>{bike.name}</span>
            <span className={styles.goodFor}>{bike.goodFor}</span>
            <span className={styles.more}>
              <span>{bike.description}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div className={styles.stage} data-type={type}>
        <div key={type} className={styles.bike}>
          <BikeArt type={type} />
        </div>
      </div>
    </div>
  );
}
