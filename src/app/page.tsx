'use client';

import { useState } from "react";
import styles from "./page.module.css";
import VideoCard from "./components/VideoCard";
import { videos, CATEGORIES } from "./data/videos";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredVideos = selectedCategory === "All"
    ? videos
    : videos.filter(video => video.category === selectedCategory);

  return (
    <div className={styles.homepageContainer}>
      {/* Category Filter Pills */}
      <div className={styles.categoriesWrapper}>
        <div className={styles.categoriesContainer}>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`${styles.categoryPill} ${
                selectedCategory === category ? styles.categoryPillActive : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      {filteredVideos.length > 0 ? (
        <div className={styles.videoGrid}>
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <svg viewBox="0 0 24 24" className={styles.emptyIcon}>
            <path d="M23 12s-2.005-7-11-7S1 12 1 12s2.005 7 11 7 11-7 11-7zm-11 4.5c-2.485 0-4.5-2.015-4.5-4.5s2.015-4.5 4.5-4.5 4.5 2.015 4.5 4.5-2.015 4.5-4.5 4.5z" />
          </svg>
          <h3>No videos found</h3>
          <p>Try exploring another category or check back later.</p>
        </div>
      )}
    </div>
  );
}
