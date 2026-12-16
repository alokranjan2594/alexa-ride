import { ButtonLink } from '@/components/ui/Button/Button';
import { PageHero } from '@/components/layout/PageHero/PageHero';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <PageHero
      city="pushkar"
      bike="adventure"
      title="This road isn’t on our map"
      intro="The page may have moved. Try one of our destinations instead."
    >
      <ButtonLink href="/destinations" variant="dark" size="large" className={styles.action}>
        See destinations
      </ButtonLink>
    </PageHero>
  );
}
