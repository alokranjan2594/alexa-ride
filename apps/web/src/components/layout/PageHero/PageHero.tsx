import type { ReactNode } from 'react';
import type { BikeType } from '@/data/bikes';
import type { CitySlug } from '@/data/destinations';
import { BikeArt } from '@/features/scenery/BikeArt';
import { MotionToggle } from '@/features/scenery/MotionToggle';
import { Scene } from '@/features/scenery/Scene';
import styles from './PageHero.module.css';

interface PageHeroProps {
  city: CitySlug;
  bike: BikeType;
  title: string;
  intro: string;
  children?: ReactNode;
}

/** The scenic header shared by every page except the home page. */
export function PageHero({ city, bike, title, intro, children }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <Scene city={city} moving className={styles.scene}>
        <div className={styles.bike}>
          <BikeArt type={bike} rider moving />
        </div>
      </Scene>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.intro}>{intro}</p>
        {children}
      </div>
      <MotionToggle />
    </section>
  );
}
