'use client';

import Link from 'next/link';
import styles from './ShortsShelf.module.css';
import { Short } from '../data/shorts';

interface ShortsShelfProps {
  shorts: Short[];
}

export default function ShortsShelf({ shorts }: ShortsShelfProps) {
  return (
    <section className={styles.shortsShelf}>
      <div className={styles.shelfHeader}>
        <div className={styles.shelfTitleRow}>
          <div className={styles.shortsLogo}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
              <path
                d="M10 14.65v-5.3L15 12l-5 2.65z"
                fill="currentColor"
              />
              <path
                d="M17.77 10.32c-.77-.32-1.2-.5-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25z"
                fill="var(--accent-red)"
              />
            </svg>
            <span className={styles.shelfTitle}>Shorts</span>
          </div>
          <Link href="/shorts" className={styles.viewAllLink}>
            View all
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
          </Link>
        </div>
      </div>

      <div className={styles.shelfScroll}>
        {shorts.map((short) => (
          <Link key={short.id} href="/shorts" className={styles.shelfCardLink}>
            <div className={styles.shelfCard}>
              <img
                src={short.thumbnail}
                alt={short.title}
                className={styles.shelfThumbnail}
                loading="lazy"
              />
              <div className={styles.shelfCardGradient} />

              {/* Shorts badge */}
              <div className={styles.shortsBadge}>
                <svg viewBox="0 0 24 24" width="12" height="12" fill="white">
                  <path d="M10 14.65v-5.3L15 12l-5 2.65z" />
                </svg>
                SHORT
              </div>

              <div className={styles.shelfCardInfo}>
                <h4 className={styles.shelfCardTitle}>{short.title}</h4>
                <span className={styles.shelfCardViews}>{short.views} views</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
