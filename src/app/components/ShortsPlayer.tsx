'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import styles from './ShortsPlayer.module.css';
import { Short } from '../data/shorts';
import { useApp } from '../context/AppContext';
import ShareModal from './ShareModal';

interface ShortCardProps {
  short: Short;
  isActive: boolean;
  isLiked: boolean;
  isDisliked: boolean;
  isSubscribed: boolean;
  onLike: () => void;
  onDislike: () => void;
  onSubscribe: () => void;
  onCommentClick: () => void;
  onShareClick: () => void;
}

function ShortCard({
  short,
  isActive,
  isLiked,
  isDisliked,
  isSubscribed,
  onLike,
  onDislike,
  onSubscribe,
  onCommentClick,
  onShareClick,
}: ShortCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.play()
        .then(() => setIsPlaying(true))
        .catch((e) => {
          console.log('Autoplay prevented: ', e);
          setIsPlaying(false);
        });
    } else {
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().then(() => setIsPlaying(true));
    }
  };

  return (
    <div className={`${styles.shortCard} ${isActive ? styles.shortCardActive : ''}`}>
      <div className={styles.shortVisual} onClick={handleVideoClick}>
        <video
          ref={videoRef}
          src={short.videoUrl}
          poster={short.thumbnail}
          className={styles.shortVideo}
          loop
          muted
          playsInline
        />
        <div className={styles.shortOverlayGradient} />

        {/* Play/Pause center overlay when paused */}
        {!isPlaying && (
          <div className={styles.playOverlay}>
            <div className={styles.playButton}>
              <svg viewBox="0 0 24 24" width="48" height="48" fill="white">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}

        {/* Bottom info overlay */}
        <div className={styles.shortBottomInfo}>
          <div className={styles.shortChannelRow}>
            <img src={short.channelAvatar} alt={short.channel} className={styles.shortChannelAvatar} />
            <span className={styles.shortChannelName}>{short.channel}</span>
            <button 
              className={`${styles.subscribeChip} ${isSubscribed ? styles.subscribeChipActive : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onSubscribe();
              }}
            >
              {isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>
          <h3 className={styles.shortTitle}>{short.title}</h3>
          <div className={styles.shortMusicRow}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
            <span className={styles.shortMusicText}>Original audio — {short.channel}</span>
          </div>
        </div>

        {/* Side action buttons */}
        <div className={styles.shortActions}>
          <button
            className={`${styles.shortActionBtn} ${isLiked ? styles.shortActionBtnActive : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onLike();
            }}
            aria-label="Like"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
            </svg>
            <span>{isLiked ? parseInt(short.likes) + 1 + 'K' : short.likes}</span>
          </button>

          <button
            className={`${styles.shortActionBtn} ${isDisliked ? styles.shortActionBtnActive : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onDislike();
            }}
            aria-label="Dislike"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
            </svg>
            <span>Dislike</span>
          </button>

          <button 
            className={styles.shortActionBtn} 
            onClick={(e) => {
              e.stopPropagation();
              onCommentClick();
            }}
            aria-label="Comments"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z" />
            </svg>
            <span>{short.comments}</span>
          </button>

          <button 
            className={styles.shortActionBtn} 
            onClick={(e) => {
              e.stopPropagation();
              onShareClick();
            }}
            aria-label="Share"
          >
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M14 9V3L22 12L14 21V15C8.44 15 4.78 17.03 2 21C3.11 15.33 6.22 9.67 14 9Z" />
            </svg>
            <span>Share</span>
          </button>

          {/* Sound disc */}
          <div className={`${styles.soundDisc} ${isActive && isPlaying ? styles.soundDiscSpin : ''}`}>
            <img src={short.channelAvatar} alt="" className={styles.soundDiscImg} />
          </div>
        </div>

        {/* View count and Duration badges */}
        <div className={styles.durationPill}>{short.duration}</div>
        <div className={styles.viewsPill}>{short.views} views</div>
      </div>
    </div>
  );
}

export default function ShortsPlayer() {
  const { 
    shorts: contextShorts, 
    subscribedChannels, 
    likedShorts, 
    dislikedShorts, 
    toggleSubscribe, 
    toggleLikeShort, 
    toggleDislikeShort 
  } = useApp();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeShorts, setActiveShorts] = useState<Short[]>([]);
  const [shareShort, setShareShort] = useState<Short | null>(null);
  
  // Comments Drawer State
  const [commentsShortId, setCommentsShortId] = useState<string | null>(null);
  const [newComment, setNewComment] = useState('');
  const [commentsMap, setCommentsMap] = useState<Record<string, Array<{author: string, text: string, timestamp: string}>>>({});

  const containerRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);
  const touchStartY = useRef(0);

  // Sync with context shorts list
  useEffect(() => {
    if (contextShorts.length > 0) {
      setActiveShorts(contextShorts);
    }
  }, [contextShorts]);

  // Load/mock comments for a short
  useEffect(() => {
    if (commentsShortId && !commentsMap[commentsShortId]) {
      setCommentsMap(prev => ({
        ...prev,
        [commentsShortId]: [
          { author: 'JaneDoe', text: 'This tutorial is pure gold! 🔥', timestamp: '2h ago' },
          { author: 'WebDevSam', text: 'Clear and concise, thank you!', timestamp: '5h ago' },
          { author: 'CodeExplorer', text: 'Is this supported in React 19?', timestamp: '1d ago' },
        ]
      }));
    }
  }, [commentsShortId, commentsMap]);

  // Dynamic Infinite Scroll Trigger
  useEffect(() => {
    if (currentIndex >= activeShorts.length - 2 && activeShorts.length > 0) {
      // Append shuffled list to create endless feed
      setActiveShorts(prev => [
        ...prev,
        ...contextShorts.map(s => ({
          ...s,
          id: `${s.id}-inf-${Math.random().toString(36).substring(2, 6)}`
        }))
      ]);
    }
  }, [currentIndex, activeShorts.length, contextShorts]);

  const scrollToIndex = useCallback((index: number) => {
    if (containerRef.current && !isScrollingRef.current) {
      isScrollingRef.current = true;
      const cards = containerRef.current.querySelectorAll(`.${styles.shortCard}`);
      if (cards[index]) {
        cards[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
        setCurrentIndex(index);
        setTimeout(() => { isScrollingRef.current = false; }, 600);
      }
    }
  }, []);

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    if (isScrollingRef.current) return;
    if (e.deltaY > 30 && currentIndex < activeShorts.length - 1) {
      scrollToIndex(currentIndex + 1);
    } else if (e.deltaY < -30 && currentIndex > 0) {
      scrollToIndex(currentIndex - 1);
    }
  }, [currentIndex, activeShorts.length, scrollToIndex]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback((e: TouchEvent) => {
    if (isScrollingRef.current) return;
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    if (deltaY > 50 && currentIndex < activeShorts.length - 1) {
      scrollToIndex(currentIndex + 1);
    } else if (deltaY < -50 && currentIndex > 0) {
      scrollToIndex(currentIndex - 1);
    }
  }, [currentIndex, activeShorts.length, scrollToIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleWheel, handleTouchStart, handleTouchEnd]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' && currentIndex < activeShorts.length - 1) {
        e.preventDefault();
        scrollToIndex(currentIndex + 1);
      } else if (e.key === 'ArrowUp' && currentIndex > 0) {
        e.preventDefault();
        scrollToIndex(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, activeShorts.length, scrollToIndex]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !commentsShortId) return;

    setCommentsMap(prev => ({
      ...prev,
      [commentsShortId]: [
        { author: 'You', text: newComment.trim(), timestamp: 'Just now' },
        ...(prev[commentsShortId] || [])
      ]
    }));
    setNewComment('');
  };

  const getBaseId = (id: string) => {
    return id.split('-inf-')[0];
  };

  return (
    <div className={styles.shortsPageContainer}>
      {/* Navigation arrows */}
      <button
        className={`${styles.navArrow} ${styles.navArrowUp}`}
        onClick={() => scrollToIndex(currentIndex - 1)}
        disabled={currentIndex === 0}
        aria-label="Previous short"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
        </svg>
      </button>
      <button
        className={`${styles.navArrow} ${styles.navArrowDown}`}
        onClick={() => scrollToIndex(currentIndex + 1)}
        disabled={currentIndex === activeShorts.length - 1}
        aria-label="Next short"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
        </svg>
      </button>

      {/* Progress indicator */}
      <div className={styles.progressBar}>
        {activeShorts.slice(0, 15).map((_, idx) => (
          <div
            key={idx}
            className={`${styles.progressDot} ${idx === currentIndex ? styles.progressDotActive : ''} ${idx < currentIndex ? styles.progressDotPassed : ''}`}
            onClick={() => scrollToIndex(idx)}
          />
        ))}
      </div>

      {/* Scrollable shorts feed */}
      <div className={styles.shortsFeed} ref={containerRef}>
        {activeShorts.map((short, index) => {
          const baseId = getBaseId(short.id);
          return (
            <ShortCard
              key={short.id}
              short={short}
              isActive={index === currentIndex}
              isLiked={likedShorts.has(baseId)}
              isDisliked={dislikedShorts.has(baseId)}
              isSubscribed={subscribedChannels.has(short.channel)}
              onLike={() => toggleLikeShort(baseId)}
              onDislike={() => toggleDislikeShort(baseId)}
              onSubscribe={() => toggleSubscribe(short.channel)}
              onCommentClick={() => setCommentsShortId(short.id)}
              onShareClick={() => setShareShort(short)}
            />
          );
        })}
      </div>

      {/* Counter */}
      <div className={styles.counterPill}>
        {currentIndex + 1} / {activeShorts.length}
      </div>

      {/* Slide-out Comments Drawer */}
      {commentsShortId && (
        <div className={styles.drawerOverlay} onClick={() => setCommentsShortId(null)}>
          <div className={styles.commentsDrawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <h4>Comments</h4>
              <button onClick={() => setCommentsShortId(null)} className={styles.closeBtn}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleAddComment} className={styles.drawerCommentForm}>
              <input 
                type="text" 
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className={styles.drawerInput}
              />
              <button type="submit" className={styles.drawerSendBtn}>
                Post
              </button>
            </form>

            <div className={styles.drawerCommentsList}>
              {(commentsMap[commentsShortId] || []).map((comment, index) => (
                <div key={index} className={styles.drawerCommentItem}>
                  <div className={styles.drawerCommentAvatar}>
                    {comment.author[0].toUpperCase()}
                  </div>
                  <div className={styles.drawerCommentContent}>
                    <div className={styles.drawerCommentMeta}>
                      <span className={styles.drawerCommentAuthor}>{comment.author}</span>
                      <span className={styles.drawerCommentTime}>{comment.timestamp}</span>
                    </div>
                    <p className={styles.drawerCommentText}>{comment.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Modal overlay */}
      {shareShort && (
        <ShareModal 
          shortId={getBaseId(shareShort.id)} 
          title={shareShort.title} 
          onClose={() => setShareShort(null)} 
        />
      )}
    </div>
  );
}
