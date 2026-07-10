'use client';

import { useState, useRef, useEffect } from "react";
import styles from "./page.module.css";
import VideoCard from "./components/VideoCard";
import ShortsShelf from "./components/ShortsShelf";
import { useApp } from "./context/AppContext";

export default function Home() {
  const { videos, shorts } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Dynamically compute unique categories from actual videos and shorts list
  const dynamicCategories = [
    "All",
    ...Array.from(new Set([
      ...videos.map(v => v.category),
      ...shorts.map(s => s.category)
    ]))
  ];

  const filteredVideos = selectedCategory === "All"
    ? videos
    : videos.filter(video => video.category === selectedCategory);

  const filteredShorts = selectedCategory === "All"
    ? shorts
    : shorts.filter(s => s.category === selectedCategory);

  const checkScrollLimits = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container;
      setShowLeftArrow(scrollLeft > 5);
      // Give a tiny tolerance buffer (5px) for rounding discrepancies
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 5);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScrollLimits);
      // Initial check
      checkScrollLimits();
      
      // Recheck when dynamic categories change
      const resizeObserver = new ResizeObserver(() => checkScrollLimits());
      resizeObserver.observe(container);
      
      return () => {
        container.removeEventListener("scroll", checkScrollLimits);
        resizeObserver.disconnect();
      };
    }
  }, [dynamicCategories.length]);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.6;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className={styles.homepageContainer}>
      {/* Category Filter Pills Banner */}
      <div className={styles.categoriesWrapper}>
        {showLeftArrow && (
          <>
            <div className={`${styles.fadeMask} ${styles.leftFade}`} />
            <button 
              className={`${styles.scrollArrowBtn} ${styles.leftArrowBtn}`} 
              onClick={() => scroll("left")}
              aria-label="Scroll left"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>
          </>
        )}

        <div className={styles.categoriesContainer} ref={scrollContainerRef}>
          {dynamicCategories.map((category) => (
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

        {showRightArrow && (
          <>
            <div className={`${styles.fadeMask} ${styles.rightFade}`} />
            <button 
              className={`${styles.scrollArrowBtn} ${styles.rightArrowBtn}`} 
              onClick={() => scroll("right")}
              aria-label="Scroll right"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Shorts Shelf */}
      {filteredShorts.length > 0 && (
        <ShortsShelf shorts={filteredShorts.slice(0, 8)} />
      )}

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
