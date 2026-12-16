import Link from 'next/link';
import type { ComponentProps } from 'react';
import { cx } from '@/lib/cx';
import styles from './Button.module.css';

interface Look {
  variant?: 'primary' | 'dark' | 'plain';
  size?: 'medium' | 'large';
}

const look = ({ variant = 'primary', size = 'medium' }: Look, className?: string) =>
  cx(styles.button, styles[variant], styles[size], className);

export function Button({ variant, size, className, ...props }: Look & ComponentProps<'button'>) {
  return <button className={look({ variant, size }, className)} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: Look & ComponentProps<typeof Link>) {
  return <Link className={look({ variant, size }, className)} {...props} />;
}
