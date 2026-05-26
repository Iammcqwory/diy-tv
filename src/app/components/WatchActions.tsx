'use client';

import { useState } from "react";
import styles from "../page.module.css";

interface WatchActionsProps {
  channel: string;
  channelAvatar: string;
  initialLikes: string;
}

export default function WatchActions({ channel, channelAvatar, initialLikes }: WatchActionsProps) {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    if (disliked) setDisliked(false);
  };

  const handleDislike = () => {
    setDisliked(!disliked);
    if (liked) setLiked(false);
  };

  return (
    <div className={styles.videoMetaContainer}>
      <div className={styles.channelMetaLeft}>
        <img src={channelAvatar} alt={channel} className={styles.channelMetaAvatar} />
        <div className={styles.channelMetaInfo}>
          <h4 className={styles.channelMetaName}>{channel}</h4>
          <span className={styles.subscribersCount}>4.2M subscribers</span>
        </div>
        <button
          onClick={() => setSubscribed(!subscribed)}
          className={`${styles.subscribeButton} ${
            subscribed ? styles.subscribedButtonActive : ""
          }`}
        >
          {subscribed ? "Subscribed" : "Subscribe"}
        </button>
      </div>

      <div className={styles.videoActionsRight}>
        <div className={styles.likeDislikeGroup}>
          <button
            onClick={handleLike}
            className={`${styles.actionButton} ${liked ? styles.actionButtonActive : ""}`}
            aria-label="Like"
          >
            <svg viewBox="0 0 24 24" className={styles.icon}>
              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z" fill="currentColor" />
            </svg>
            <span>{liked ? "Liked" : initialLikes}</span>
          </button>
          <div className={styles.actionDivider} />
          <button
            onClick={handleDislike}
            className={`${styles.actionButton} ${disliked ? styles.actionButtonActive : ""}`}
            aria-label="Dislike"
          >
            <svg viewBox="0 0 24 24" className={styles.icon}>
              <path d="M19 15h4V3h-4v12zm-4 0c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73V4c0-1.1-.9-2-2-2H9c-.83 0-1.54.5-1.84 1.22L4.14 10.27c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L11.83 23l6.58-6.59c.37-.36.59-.86.59-1.41V15z" fill="currentColor" />
            </svg>
          </button>
        </div>

        <button className={styles.actionButton} aria-label="Share">
          <svg viewBox="0 0 24 24" className={styles.icon} fill="currentColor">
            <path d="M11.24 7.75c-3.15.54-5.32 2.87-6.51 6.99 1.48-2.61 3.52-3.8 6.51-3.8V15L20 9.5 11.24 4v3.75z" />
          </svg>
          <span>Share</span>
        </button>

        <button className={styles.actionButton} aria-label="Download">
          <svg viewBox="0 0 24 24" className={styles.icon} fill="currentColor">
            <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z" />
          </svg>
          <span>Download</span>
        </button>
      </div>
    </div>
  );
}
