'use client';

import { useEffect, useState } from 'react';
import { cx } from '@/lib/cx';
import styles from './MotionToggle.module.css';

/** Pauses the moving scenery. The choice lasts while moving between pages. */
export function MotionToggle({ className }: { className?: string }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => setPaused(document.documentElement.dataset.scenery === 'paused'), []);

  function toggle() {
    document.documentElement.dataset.scenery = paused ? 'moving' : 'paused';
    setPaused(!paused);
  }

  return (
    <button type="button" className={cx(styles.toggle, className)} onClick={toggle}>
      {paused ? 'Play animation' : 'Pause animation'}
    </button>
  );
}
