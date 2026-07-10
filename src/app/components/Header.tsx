'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import styles from "../page.module.css";
import UploadModal from "./UploadModal";

export default function Header() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/search?q=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button className={styles.menuButton} aria-label="Menu">
            <svg viewBox="0 0 24 24" className={styles.icon} fill="currentColor">
              <path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z" />
            </svg>
          </button>
          <Link href="/" className={styles.logoContainer}>
            <svg viewBox="0 0 24 24" className={styles.logoIcon}>
              <path d="M23 12s-2.005-7-11-7S1 12 1 12s2.005 7 11 7 11-7 11-7zm-11 4.5c-2.485 0-4.5-2.015-4.5-4.5s2.015-4.5 4.5-4.5 4.5 2.015 4.5 4.5-2.015 4.5-4.5 4.5z" fill="#ff0000" />
              <circle cx="12" cy="12" r="2.5" fill="#ffffff" />
            </svg>
            <span className={styles.logoText}>DIY<span className={styles.logoTextHighlight}>TV</span></span>
          </Link>
        </div>

        <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
          <div className={styles.searchContainer}>
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Search tutorials..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className={styles.clearButton}
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <svg viewBox="0 0 24 24" className={styles.iconSmall}>
                  <path d="M12.7 12l6.6 6.6-.7.7-6.6-6.6-6.6 6.6-.7-.7 6.6-6.6-6.6-6.6.7-.7 6.6 6.6 6.6-6.6.7.7-6.6 6.6z" />
                </svg>
              </button>
            )}
          </div>
          <button type="submit" className={styles.searchButton} aria-label="Search">
            <svg viewBox="0 0 24 24" className={styles.icon}>
              <path d="M20.87 20.17l-5.59-5.59C16.35 13.35 17 11.75 17 10c0-3.87-3.13-7-7-7s-7 3.13-7 7 3.13 7 7 7c1.75 0 3.35-.65 4.58-1.71l5.59 5.59.7-.71zM10 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
            </svg>
          </button>
        </form>

        <div className={styles.headerRight}>
          <button 
            className={styles.headerActionButton} 
            aria-label="Create Video"
            onClick={() => setIsUploadOpen(true)}
          >
            <svg viewBox="0 0 24 24" className={styles.icon} fill="currentColor">
              <path d="M14 13h-3v3H9v-3H6v-2h3V8h2v3h3v2zm9-9v12c0 2.2-1.8 4-4 4H5c-2.2 0-4-1.8-4-4V4c0-2.2 1.8-4 4-4h14c2.2 0 4 1.8 4 4zm-1 0c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4z" />
            </svg>
          </button>
          <button className={styles.headerActionButton} aria-label="Notifications">
            <svg viewBox="0 0 24 24" className={styles.icon} fill="currentColor">
              <path d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2zm11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6l2 2zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10v-7z" />
            </svg>
            <span className={styles.notificationBadge}>3</span>
          </button>
          <div className={styles.profileBadge} title="User Profile">M</div>
        </div>
      </header>

      {isUploadOpen && <UploadModal onClose={() => setIsUploadOpen(false)} />}
    </>
  );
}