import Link from 'next/link';
import type { Destination } from '@/data/destinations';
import { Scene } from '@/features/scenery/Scene';
import styles from './DestinationCard.module.css';

/** A city shown as an Indian highway milestone, with a view through the top of the stone. */
export function DestinationCard({ slug, name, nameHindi, stateCode, state, tagline }: Destination) {
  return (
    <Link href={`/destinations/${slug}`} className={styles.card}>
      <Scene city={slug} className={styles.view} />
      <div className={styles.base}>
        <span lang="hi" className={styles.hindi} aria-hidden="true">
          {nameHindi}
        </span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.tagline}>{tagline}</p>
        <p className={styles.plate} title={`${state} number plates start with ${stateCode}`}>
          {stateCode} <span>{state}</span>
        </p>
      </div>
    </Link>
  );
}
