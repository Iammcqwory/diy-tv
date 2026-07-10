'use client';

import { useState } from 'react';
import styles from './ShortsPlayer.module.css';

interface ShareModalProps {
  shortId: string;
  title: string;
  onClose: () => void;
}

export default function ShareModal({ shortId, title, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/shorts?v=${shortId}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.shareModal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>Share this Short</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
            </svg>
          </button>
        </div>

        <div className={styles.modalContent}>
          <p className={styles.shareTitle}>&quot;{title}&quot;</p>
          
          <div className={styles.linkContainer}>
            <input 
              type="text" 
              readOnly 
              value={shareUrl} 
              className={styles.shareInput}
            />
            <button 
              className={`${styles.copyBtn} ${copied ? styles.copyBtnActive : ''}`} 
              onClick={copyToClipboard}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div className={styles.socialGrid}>
            <div className={styles.socialItem} onClick={copyToClipboard}>
              <div className={`${styles.socialIcon} ${styles.socialCopy}`}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                </svg>
              </div>
              <span>Copy Link</span>
            </div>
            <div className={styles.socialItem} onClick={() => alert('Mock shared to WhatsApp!')}>
              <div className={`${styles.socialIcon} ${styles.socialWa}`}>
                💬
              </div>
              <span>WhatsApp</span>
            </div>
            <div className={styles.socialItem} onClick={() => alert('Mock shared to Twitter/X!')}>
              <div className={`${styles.socialIcon} ${styles.socialX}`}>
                𝕏
              </div>
              <span>X / Twitter</span>
            </div>
            <div className={styles.socialItem} onClick={() => alert('Mock shared to Email!')}>
              <div className={`${styles.socialIcon} ${styles.socialEmail}`}>
                ✉️
              </div>
              <span>Email</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
