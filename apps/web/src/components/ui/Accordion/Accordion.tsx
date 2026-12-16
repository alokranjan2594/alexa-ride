import styles from './Accordion.module.css';

interface AccordionProps {
  items: readonly { question: string; answer: string }[];
}

/** Built on <details>, so it works without JavaScript and one opens at a time. */
export function Accordion({ items }: AccordionProps) {
  return (
    <div className={styles.list}>
      {items.map(({ question, answer }) => (
        <details key={question} name="faq" className={styles.item}>
          <summary className={styles.question}>
            {question}
            <svg className={styles.icon} viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
              <path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <p className={styles.answer}>{answer}</p>
        </details>
      ))}
    </div>
  );
}
