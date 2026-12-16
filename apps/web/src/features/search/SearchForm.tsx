'use client';

import { useRouter } from 'next/navigation';
import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button/Button';
import { SelectField, TextField } from '@/components/ui/Field/Field';
import { type BikeType, bikes } from '@/data/bikes';
import { type CitySlug, destinations } from '@/data/destinations';
import { todayInIndia } from '@/lib/dates';
import styles from './SearchForm.module.css';

interface SearchFormProps {
  city: CitySlug;
  onCityChange: (city: CitySlug) => void;
  bike: BikeType;
  onBikeChange: (bike: BikeType) => void;
}

export function SearchForm({ city, onCityChange, bike, onBikeChange }: SearchFormProps) {
  const router = useRouter();
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  // Set in the browser, because the page itself may have been built days ago.
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(todayInIndia()), []);

  function changePickup(day: string) {
    setPickup(day);
    if (dropoff && dropoff < day) setDropoff(day);
  }

  function search(event: FormEvent) {
    event.preventDefault();
    const trip = new URLSearchParams({ pickup, return: dropoff, bike });
    router.push(`/destinations/${city}?${trip}`);
  }

  return (
    <form id="search" className={styles.form} onSubmit={search} aria-label="Find a bike">
      <SelectField label="Where to" value={city} onChange={(e) => onCityChange(e.target.value as CitySlug)}>
        {destinations.map(({ slug, name }) => (
          <option key={slug} value={slug}>
            {name}
          </option>
        ))}
      </SelectField>
      <TextField label="Pick up" type="date" required min={today} value={pickup} onChange={(e) => changePickup(e.target.value)} />
      <TextField label="Return" type="date" required min={pickup || today} value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
      <SelectField label="Bike" value={bike} onChange={(e) => onBikeChange(e.target.value as BikeType)}>
        {bikes.map(({ type, name }) => (
          <option key={type} value={type}>
            {name}
          </option>
        ))}
      </SelectField>
      <Button type="submit" size="large" className={styles.submit}>
        Search bikes
      </Button>
    </form>
  );
}
