import Link from 'next/link';
import Image from 'next/image';
import styles from './JumpFestaFeature.module.css';

export function JumpFestaFeature() {
  return <Link className={styles.orbit} href="/jump-festa" aria-label="Explore Jump Festa news and announcements">
    <span className={styles.pulse} />
    <span className={styles.badge}><Image src="/jump-festa-2027-key-visual.webp" alt="" fill unoptimized sizes="110px" /><span className={styles.badgeShade} /><span className={styles.jp}>JUMP FESTA</span><strong>JF</strong><span className={styles.year}>2027</span></span>
    <span className={styles.label}>JUMP FESTA <i>↗</i></span>
  </Link>;
}
