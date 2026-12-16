import { type ReactNode, useId } from 'react';
import type { CitySlug } from '@/data/destinations';
import { cx } from '@/lib/cx';
import { landscapes } from './landscapes';
import { HEIGHT, TILE } from './shapes';
import styles from './Scene.module.css';

interface SceneProps {
  city: CitySlug;
  /** Scrolls the scenery past, as if riding through it. */
  moving?: boolean;
  className?: string;
  /** Anything standing on the road, usually a bike. */
  children?: ReactNode;
}

/** An illustrated roadside view of one city. Decorative, so hidden from screen readers. */
export function Scene({ city, moving = false, className, children }: SceneProps) {
  const { sky, sun, far, middle, near } = landscapes[city];
  const Layer = moving ? LoopingLayer : StillLayer;
  return (
    <div className={cx(styles.scene, className)} style={{ background: sky }} data-moving={moving || undefined} aria-hidden="true">
      <div className={styles.sun} style={{ background: sun }} />
      <Layer className={styles.far}>{far}</Layer>
      <Layer className={styles.middle}>{middle}</Layer>
      <Layer className={styles.near}>{near}</Layer>
      <div className={styles.road}>
        <div className={cx(styles.lane, moving && styles.laneMoving)} />
      </div>
      {children}
    </div>
  );
}

interface LayerProps {
  className?: string;
  children: ReactNode;
}

function StillLayer({ className, children }: LayerProps) {
  return (
    <svg className={cx(styles.layer, styles.still, className)} viewBox={`0 0 ${TILE} ${HEIGHT}`} preserveAspectRatio="xMidYMax slice">
      {children}
    </svg>
  );
}

/** Repeats a tile and slides by exactly one tile, so the loop has no visible seam. */
function LoopingLayer({ className, children }: LayerProps) {
  const id = useId();
  return (
    <svg className={cx(styles.layer, styles.looping, className)} viewBox={`0 0 ${3 * TILE} ${HEIGHT}`}>
      <defs>
        <g id={id}>{children}</g>
      </defs>
      {[-1, 0, 1, 2, 3].map((tile) => (
        <use key={tile} href={`#${id}`} x={tile * TILE} />
      ))}
    </svg>
  );
}
