'use client';

import { useState } from 'react';
import { useApp } from '../context/AppContext';
import styles from './ShortsPlayer.module.css';

interface UploadModalProps {
  onClose: () => void;
}

export default function UploadModal({ onClose }: UploadModalProps) {
  const { addVideo, addShort } = useApp();
  
  const [type, setType] = useState<'video' | 'short'>('video');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('React');
  const [channel, setChannel] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !channel.trim()) {
      alert('Please fill out Title and Channel fields.');
      return;
    }

    const randomId = Math.random().toString(36).substring(2, 9);
    const channelAvatar = `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(channel)}`;

    if (type === 'video') {
      const finalThumb = thumbnailUrl.trim() || `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60`;
      addVideo({
        id: randomId,
        title,
        channel,
        channelAvatar,
        thumbnail: finalThumb,
        views: '0 views',
        uploadedAt: 'Just now',
        duration: '10:00',
        category,
        description: 'Uploaded by user on DIY TV'
      });
      alert('Successfully uploaded a new video!');
    } else {
      const finalUrl = mediaUrl.trim() || 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-programmer-typing-on-a-keyboard-40546-large.mp4';
      const finalThumb = thumbnailUrl.trim() || `https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&auto=format&fit=crop&q=60`;
      addShort({
        id: `short-${randomId}`,
        title,
        channel,
        channelAvatar,
        thumbnail: finalThumb,
        videoUrl: finalUrl,
        views: '0',
        likes: '0',
        comments: '0',
        duration: '0:30',
        category
      });
      alert('Successfully uploaded a new Short!');
    }
    
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.shareModal} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
        <div className={styles.modalHeader}>
          <h3>Create / Upload Content</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.uploadForm}>
          <div className={styles.formGroup}>
            <label>Content Type</label>
            <div className={styles.toggleGroup}>
              <button 
                type="button" 
                className={`${styles.toggleBtn} ${type === 'video' ? styles.toggleBtnActive : ''}`}
                onClick={() => setType('video')}
              >
                Long-form Video
              </button>
              <button 
                type="button" 
                className={`${styles.toggleBtn} ${type === 'short' ? styles.toggleBtnActive : ''}`}
                onClick={() => setType('short')}
              >
                DIY Short / Reel
              </button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="title">Title *</label>
            <input 
              id="title"
              type="text" 
              required 
              placeholder="e.g. Flexbox VS Grid in 60s" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className={styles.uploadInput}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="channel">Channel Name *</label>
            <input 
              id="channel"
              type="text" 
              required 
              placeholder="e.g. MasterCoder" 
              value={channel} 
              onChange={(e) => setChannel(e.target.value)}
              className={styles.uploadInput}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="category">Category</label>
            <select 
              id="category"
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
              className={styles.uploadSelect}
            >
              <option value="React">React</option>
              <option value="Next.js">Next.js</option>
              <option value="TypeScript">TypeScript</option>
              <option value="CSS">CSS</option>
              <option value="AI">AI</option>
              <option value="Space">Space</option>
            </select>
          </div>

          {type === 'short' ? (
            <div className={styles.formGroup}>
              <label htmlFor="mediaUrl">Video URL (Direct MP4) *</label>
              <input 
                id="mediaUrl"
                type="text" 
                placeholder="Leave blank for mock loopable video" 
                value={mediaUrl} 
                onChange={(e) => setMediaUrl(e.target.value)}
                className={styles.uploadInput}
              />
            </div>
          ) : null}

          <div className={styles.formGroup}>
            <label htmlFor="thumbnailUrl">Thumbnail Image URL</label>
            <input 
              id="thumbnailUrl"
              type="text" 
              placeholder="Leave blank for random tech background" 
              value={thumbnailUrl} 
              onChange={(e) => setThumbnailUrl(e.target.value)}
              className={styles.uploadInput}
            />
          </div>

          <button type="submit" className={styles.uploadSubmitBtn}>
            Publish Content
          </button>
        </form>
      </div>
    </div>
  );
}
