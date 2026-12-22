'use client';

import { useEffect } from 'react';
import styles from './error.module.css';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep the diagnostic in development tools without exposing internals to visitors.
    if (process.env.NODE_ENV !== 'production') console.error('OTAKUVA page error');
  }, []);

  return (
    <main className={styles.page} role="alert">
      <div className={styles.mark}>O</div>
      <p className={styles.kicker}>OTAKUVA</p>
      <h1>That page hit a small snag.</h1>
      <p className={styles.copy}>Your account and library are safe. Try the page again, or return to the home screen.</p>
      <div className={styles.actions}>
        <button type="button" onClick={() => reset()} className={styles.primary}>Try again</button>
        <a href="/" className={styles.secondary}>Go home</a>
      </div>
    </main>
  );
}
