import { videos } from "../data/videos";
import WatchActions from "../components/WatchActions";
import WatchComments from "../components/WatchComments";
import Link from "next/link";
import styles from "../page.module.css";

interface SearchParams {
  v?: string;
}

export default async function WatchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolvedParams = await searchParams;
  const videoId = resolvedParams.v;
  
  // Find current video or default to first
  const currentVideo = videos.find((v) => v.id === videoId) || videos[0];

  // Recommendations: exclude current video
  const recommendedVideos = videos.filter((v) => v.id !== currentVideo.id);

  return (
    <div className={styles.watchContainer}>
      <div className={styles.watchContentLeft}>
        {/* Iframe Video Player Wrapper */}
        <div className={styles.playerWrapper}>
          <iframe
            src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=1`}
            title={currentVideo.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className={styles.playerIframe}
          ></iframe>
        </div>

        {/* Video Details */}
        <h1 className={styles.watchVideoTitle}>{currentVideo.title}</h1>

        {/* Interactive Actions (Subscribe, Like, Share) */}
        <WatchActions
          channel={currentVideo.channel}
          channelAvatar={currentVideo.channelAvatar}
          initialLikes={currentVideo.views.split(" ")[0]} // e.g. "540K"
        />

        {/* Expandable Description Details */}
        <details className={styles.descriptionDetails} open>
          <summary className={styles.descriptionSummary}>
            <span className={styles.descriptionViews}>{currentVideo.views}</span>
            <span className={styles.descriptionDate}>{currentVideo.uploadedAt}</span>
            <span className={styles.categoryBadge}>{currentVideo.category}</span>
          </summary>
          <div className={styles.descriptionText}>
            <p>{currentVideo.description}</p>
            <div className={styles.descriptionDivider} />
            <p className={styles.descriptionFooter}>
              Follow {currentVideo.channel} for more awesome tutorials on {currentVideo.category}!
            </p>
          </div>
        </details>

        {/* Comments Section */}
        <WatchComments videoId={currentVideo.id} />
      </div>

      {/* Recommended Videos Sidebar */}
      <div className={styles.watchSidebarRight}>
        <h3 className={styles.sidebarTitle}>Up Next</h3>
        <div className={styles.recommendedList}>
          {recommendedVideos.map((video) => (
            <Link
              key={video.id}
              href={`/watch?v=${video.id}`}
              className={styles.recommendedCardLink}
            >
              <div className={styles.recommendedCard}>
                <div className={styles.recommendedThumbnailContainer}>
                  <img src={video.thumbnail} alt={video.title} className={styles.recommendedThumbnail} />
                  <span className={styles.recommendedDuration}>{video.duration}</span>
                </div>
                <div className={styles.recommendedInfo}>
                  <h4 className={styles.recommendedTitle} title={video.title}>
                    {video.title}
                  </h4>
                  <div className={styles.recommendedChannel}>{video.channel}</div>
                  <div className={styles.recommendedStats}>
                    <span>{video.views}</span>
                    <span className={styles.bulletSeparator}>•</span>
                    <span>{video.uploadedAt}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
