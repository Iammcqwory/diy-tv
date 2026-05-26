import Link from "next/link";
import styles from "../page.module.css";

interface VideoCardProps {
  id: string;
  title: string;
  channel: string;
  channelAvatar: string;
  thumbnail: string;
  views: string;
  uploadedAt: string;
  duration: string;
}

export default function VideoCard({
  id,
  title,
  channel,
  channelAvatar,
  thumbnail,
  views,
  uploadedAt,
  duration,
}: VideoCardProps) {
  return (
    <Link href={`/watch?v=${id}`} className={styles.videoCardLink}>
      <div className={styles.videoCard}>
        <div className={styles.thumbnailContainer}>
          <img src={thumbnail} alt={title} className={styles.thumbnail} loading="lazy" />
          <span className={styles.durationBadge}>{duration}</span>
        </div>
        <div className={styles.videoInfo}>
          <img src={channelAvatar} alt={channel} className={styles.channelAvatar} />
          <div className={styles.textContainer}>
            <h3 className={styles.videoTitle} title={title}>{title}</h3>
            <div className={styles.channelName}>{channel}</div>
            <div className={styles.videoStats}>
              <span>{views}</span>
              <span className={styles.bulletSeparator}>•</span>
              <span>{uploadedAt}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
