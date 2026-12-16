'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/Button/Button';
import { TextField } from '@/components/ui/Field/Field';
import styles from './PartnerForm.module.css';

export function PartnerForm() {
  const [tried, setTried] = useState(false);

  // TODO: send to POST /api/partner-enquiries once the API is hosted.
  function register(event: FormEvent) {
    event.preventDefault();
    setTried(true);
  }

  return (
    <form className={styles.form} onSubmit={register}>
      <TextField label="Business email" type="email" autoComplete="email" required />
      <Button type="submit" size="large">
        Register interest
      </Button>
      <p role="status" className={styles.status}>
        {tried && 'Registration isn’t open yet, so we haven’t saved your email. Please check back soon.'}
      </p>
    </form>
  );
}
