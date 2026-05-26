import { videos } from "../data/videos";
import VideoCard from "../components/VideoCard";
import styles from "../page.module.css";

export default function TrendingPage() {
  // Sort or filter videos that are recent (e.g., uploaded 2 days ago, 3 days ago, 5 days ago, 1 week ago)
  const trendingVideos = videos.filter(
    (video) =>
      video.uploadedAt.includes("days") || video.uploadedAt.includes("week")
  );

  return (
    <div className={styles.trendingPageContainer}>
      <div className={styles.trendingHeader}>
        <div className={styles.trendingIconContainer}>
          <svg viewBox="0 0 24 24" className={styles.trendingTitleIcon}>
            <path d="M17.53 11.2c-.23-.3-.5-.56-.76-.82-.65-.6-1.4-1.03-2.03-1.66-1.46-1.46-1.78-3.87-.85-5.72-.03-.02-.06-.05-.1-.05-.08-.02-.17-.02-.25-.02-1.92.1-3.66 1-4.8 2.4-1.23 1.5-1.47 3.52-.77 5.23.03.07.07.15.1.22l-.12-.08c-.7-.57-1.1-1.43-1.17-2.38-.02-.22-.03-.45-.02-.68 0-.04-.02-.08-.05-.1-.08-.06-.18-.04-.24.03-1.8 2.02-2.3 4.98-1.2 7.5 1 2.3 3.4 3.7 5.9 3.7 2.2 0 4.3-1.1 5.5-2.9 1.2-1.8 1.2-4.1-.15-5.9z" fill="#ff0000" />
          </svg>
        </div>
        <div>
          <h1 className={styles.trendingTitle}>Trending Tutorials</h1>
          <p className={styles.trendingSubtitle}>The most popular development videos right now</p>
        </div>
      </div>

      <div className={styles.trendingGrid}>
        {trendingVideos.map((video, idx) => (
          <div key={video.id} className={styles.trendingCardWrapper}>
            <div className={styles.trendingRankBadge}>#{idx + 1}</div>
            <VideoCard {...video} />
          </div>
        ))}
      </div>
    </div>
  );
}