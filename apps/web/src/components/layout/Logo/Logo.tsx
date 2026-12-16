import Link from 'next/link';
import { site } from '@/config/site';
import styles from './Logo.module.css';

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label={`${site.name} home`}>
      <svg viewBox="0 0 40 46" width="30" height="34" aria-hidden="true">
        <path d="M2 46V20a18 18 0 0 1 36 0v26z" fill="var(--white)" stroke="var(--pine)" strokeWidth="3" />
        <path d="M3 21a17 17 0 0 1 34 0z" fill="var(--milestone)" />
        <path d="M23 12 11 29h8l-3 12 13-17h-8z" fill="var(--pine)" />
      </svg>
      {site.name}
    </Link>
  );
}
