import type { ComponentProps } from 'react';
import styles from './Field.module.css';

export function TextField({ label, ...props }: { label: string } & ComponentProps<'input'>) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      <input className={styles.control} {...props} />
    </label>
  );
}

export function SelectField({ label, children, ...props }: { label: string } & ComponentProps<'select'>) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      <select className={styles.control} {...props}>
        {children}
      </select>
    </label>
  );
}
