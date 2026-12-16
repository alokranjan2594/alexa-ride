'use client';

import { useState } from 'react';
import type { BikeType } from '@/data/bikes';
import { type CitySlug, destinations } from '@/data/destinations';
import { BikeArt } from '@/features/scenery/BikeArt';
import { MotionToggle } from '@/features/scenery/MotionToggle';
import { Scene } from '@/features/scenery/Scene';
import { SearchForm } from '@/features/search/SearchForm';
import styles from './Hero.module.css';

export function Hero() {
  // The last city stays underneath while the new one fades in over it.
  const [cities, setCities] = useState<CitySlug[]>(['manali']);
  const [bike, setBike] = useState<BikeType>('cruiser');
  const city = cities[cities.length - 1];

  function rideTo(next: CitySlug) {
    if (next !== city) setCities([city, next]);
  }

  return (
    <section className={styles.hero}>
      <div className={styles.view}>
        {cities.map((slug) => (
          <Scene key={slug} city={slug} moving className={styles.scene} />
        ))}
        <div key={bike} className={styles.bike}>
          <BikeArt type={bike} rider moving />
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>Explore India on two wheels</h1>
          <p className={styles.intro}>Rent a bike or scooter from people who know the local roads.</p>
          <fieldset className={styles.cities}>
            <legend className={styles.legend}>Where do you want to ride?</legend>
            {destinations.map(({ slug, name, nameHindi }) => (
              <label key={slug} className={styles.stone}>
                <input
                  type="radio"
                  name="hero-city"
                  className={styles.radio}
                  checked={slug === city}
                  onChange={() => rideTo(slug)}
                />
                <span lang="hi" className={styles.hindi} aria-hidden="true">
                  {nameHindi}
                </span>
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <MotionToggle className={styles.motion} />
      </div>

      <div className={styles.search}>
        <SearchForm city={city} onCityChange={rideTo} bike={bike} onBikeChange={setBike} />
      </div>
    </section>
  );
}
