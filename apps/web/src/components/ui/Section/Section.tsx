import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Section.module.css';

interface SectionProps {
  title?: string;
  intro?: string;
  tone?: 'white' | 'mist' | 'pine' | 'milestone';
  action?: ReactNode;
  children?: ReactNode;
}

/** A full-width band of the page with an optional heading and action. */
export function Section({ title, intro, tone = 'white', action, children }: SectionProps) {
  return (
    <section className={cx(styles.section, styles[tone])}>
      <div className={styles.inner}>
        {title && (
          <header className={styles.header}>
            <div>
              <h2 className={styles.title}>{title}</h2>
              {intro && <p className={styles.intro}>{intro}</p>}
            </div>
            {action}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
