import styles from './PickupChecklist.module.css';

const checks = [
  'Confirm the rental rate and that the bike is free, directly with the partner.',
  'Check licence requirements, insurance and permitted routes.',
  'Understand the deposit, fuel policy and cancellation terms.',
  'Inspect the bike and photograph its condition before you leave.',
];

export function PickupChecklist() {
  return (
    <ul className={styles.list}>
      {checks.map((check) => (
        <li key={check} className={styles.item}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {check}
        </li>
      ))}
    </ul>
  );
}
