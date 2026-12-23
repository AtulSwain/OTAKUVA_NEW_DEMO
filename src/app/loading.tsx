import styles from './loading.module.css';

export default function Loading() {
  return (
    <div className={styles.loading} role="status" aria-label="Loading OTAKUVA">
      <div className={styles.heroLine} />
      <div className={styles.titleLine} />
      <div className={styles.metaLine} />
      <div className={styles.rail}>
        {Array.from({ length: 6 }, (_, index) => <span key={index} className={styles.card} />)}
      </div>
      <span className={styles.srOnly}>Loading OTAKUVA…</span>
    </div>
  );
}
