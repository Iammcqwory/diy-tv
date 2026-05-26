'use client';

import { useState, useEffect } from "react";
import styles from "../page.module.css";

interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  publishedAt: string;
  likes: number;
}

const INITIAL_COMMENTS: Record<string, Comment[]> = {
  default: [
    {
      id: "c1",
      author: "Jane Doe",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Jane",
      text: "This explanation was incredibly clear and easy to follow! Thanks a lot for putting this together.",
      publishedAt: "2 days ago",
      likes: 24
    },
    {
      id: "c2",
      author: "Dev Guy",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Guy",
      text: "Exactly what I was looking for. Saved me hours of documentation reading.",
      publishedAt: "4 days ago",
      likes: 12
    },
    {
      id: "c3",
      author: "Code Explorer",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Explorer",
      text: "Are there any updates on this for 2026? Some syntax looks slightly different but the core concepts hold up perfectly.",
      publishedAt: "1 week ago",
      likes: 5
    }
  ]
};

export default function WatchComments({ videoId }: { videoId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newCommentText, setNewCommentText] = useState("");

  useEffect(() => {
    // Initialize mock comments specific to the video or fallback
    const videoComments = INITIAL_COMMENTS[videoId] || INITIAL_COMMENTS.default;
    setComments(videoComments);
  }, [videoId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      id: `custom-${Date.now()}`,
      author: "You (Developer)",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=You",
      text: newCommentText.trim(),
      publishedAt: "Just now",
      likes: 0
    };

    setComments([newComment, ...comments]);
    setNewCommentText("");
  };

  return (
    <div className={styles.commentsSection}>
      <h3 className={styles.commentsTitle}>{comments.length} Comments</h3>
      
      {/* Comment Input */}
      <form onSubmit={handleSubmit} className={styles.commentForm}>
        <img 
          src="https://api.dicebear.com/7.x/adventurer/svg?seed=You" 
          alt="Your avatar" 
          className={styles.userCommentAvatar} 
        />
        <div className={styles.commentInputContainer}>
          <input
            type="text"
            placeholder="Add a public comment..."
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            className={styles.commentInput}
          />
          <div className={styles.commentFormActions}>
            {newCommentText.trim() && (
              <>
                <button 
                  type="button" 
                  onClick={() => setNewCommentText("")}
                  className={styles.cancelCommentButton}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.submitCommentButton}>
                  Comment
                </button>
              </>
            )}
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className={styles.commentsList}>
        {comments.map((comment) => (
          <div key={comment.id} className={styles.commentItem}>
            <img src={comment.avatar} alt={comment.author} className={styles.commentAvatar} />
            <div className={styles.commentContent}>
              <div className={styles.commentHeader}>
                <span className={styles.commentAuthor}>{comment.author}</span>
                <span className={styles.commentTime}>{comment.publishedAt}</span>
              </div>
              <p className={styles.commentText}>{comment.text}</p>
              <div className={styles.commentActions}>
                <button className={styles.commentLikeButton}>
                  <svg viewBox="0 0 24 24" className={styles.iconSmall}>
                    <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z" />
                  </svg>
                  <span>{comment.likes}</span>
                </button>
                <button className={styles.commentDislikeButton}>
                  <svg viewBox="0 0 24 24" className={styles.iconSmall}>
                    <path d="M19 15h4V3h-4v12zm-4 0c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73V4c0-1.1-.9-2-2-2H9c-.83 0-1.54.5-1.84 1.22L4.14 10.27c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L11.83 23l6.58-6.59c.37-.36.59-.86.59-1.41V15z" />
                  </svg>
                </button>
                <button className={styles.commentReplyButton}>Reply</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
