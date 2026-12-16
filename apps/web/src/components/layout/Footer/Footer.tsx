import Link from 'next/link';
import { mainNav } from '@/config/navigation';
import { site } from '@/config/site';
import { destinations } from '@/data/destinations';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.about}>
          Helping travellers find bikes and scooters from local rental businesses across India.
        </p>
        <nav className={styles.group} aria-label="Footer">
          <h2 className={styles.heading}>Explore</h2>
          {mainNav.map(({ href, label }) => (
            <Link key={href} href={href} className={styles.link}>
              {label}
            </Link>
          ))}
        </nav>
        <nav className={styles.group} aria-label="Destinations">
          <h2 className={styles.heading}>Bike rental in</h2>
          {destinations.map(({ slug, name }) => (
            <Link key={slug} href={`/destinations/${slug}`} className={styles.link}>
              {name}
            </Link>
          ))}
        </nav>
      </div>
      <p className={styles.wordmark} aria-hidden="true">
        {site.name}
      </p>
      <p className={styles.legal}>
        © {new Date().getFullYear()} {site.name}. This is a preview and does not take live bookings.
      </p>
    </footer>
  );
}
