'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Video, videos as initialVideos } from '../data/videos';
import { Short, shorts as initialShorts } from '../data/shorts';

interface AppContextType {
  videos: Video[];
  shorts: Short[];
  subscribedChannels: Set<string>;
  likedShorts: Set<string>;
  dislikedShorts: Set<string>;
  toggleSubscribe: (channelName: string) => void;
  toggleLikeShort: (shortId: string) => void;
  toggleDislikeShort: (shortId: string) => void;
  addVideo: (video: Video) => void;
  addShort: (short: Short) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [videos, setVideos] = useState<Video[]>(initialVideos);
  const [shorts, setShorts] = useState<Short[]>(initialShorts);
  const [subscribedChannels, setSubscribedChannels] = useState<Set<string>>(new Set());
  const [likedShorts, setLikedShorts] = useState<Set<string>>(new Set());
  const [dislikedShorts, setDislikedShorts] = useState<Set<string>>(new Set());

  // Load from local storage on mount
  useEffect(() => {
    const subs = localStorage.getItem('diy_subscribed');
    const likes = localStorage.getItem('diy_liked_shorts');
    const dislikes = localStorage.getItem('diy_disliked_shorts');
    const customVideos = localStorage.getItem('diy_custom_videos');
    const customShorts = localStorage.getItem('diy_custom_shorts');

    if (subs) setSubscribedChannels(new Set(JSON.parse(subs)));
    if (likes) setLikedShorts(new Set(JSON.parse(likes)));
    if (dislikes) setDislikedShorts(new Set(JSON.parse(dislikes)));
    
    if (customVideos) {
      const parsed = JSON.parse(customVideos);
      setVideos([...initialVideos, ...parsed]);
    }
    if (customShorts) {
      const parsed = JSON.parse(customShorts);
      setShorts([...initialShorts, ...parsed]);
    }
  }, []);

  const toggleSubscribe = (channelName: string) => {
    setSubscribedChannels((prev) => {
      const next = new Set(prev);
      if (next.has(channelName)) {
        next.delete(channelName);
      } else {
        next.add(channelName);
      }
      localStorage.setItem('diy_subscribed', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const toggleLikeShort = (shortId: string) => {
    setLikedShorts((prev) => {
      const next = new Set(prev);
      if (next.has(shortId)) {
        next.delete(shortId);
      } else {
        next.add(shortId);
      }
      localStorage.setItem('diy_liked_shorts', JSON.stringify(Array.from(next)));
      return next;
    });
    setDislikedShorts((prev) => {
      const next = new Set(prev);
      next.delete(shortId);
      localStorage.setItem('diy_disliked_shorts', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const toggleDislikeShort = (shortId: string) => {
    setDislikedShorts((prev) => {
      const next = new Set(prev);
      if (next.has(shortId)) {
        next.delete(shortId);
      } else {
        next.add(shortId);
      }
      localStorage.setItem('diy_disliked_shorts', JSON.stringify(Array.from(next)));
      return next;
    });
    setLikedShorts((prev) => {
      const next = new Set(prev);
      next.delete(shortId);
      localStorage.setItem('diy_liked_shorts', JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const addVideo = (video: Video) => {
    setVideos((prev) => {
      const updated = [video, ...prev];
      const customOnly = updated.filter(v => !initialVideos.some(iv => iv.id === v.id));
      localStorage.setItem('diy_custom_videos', JSON.stringify(customOnly));
      return updated;
    });
  };

  const addShort = (short: Short) => {
    setShorts((prev) => {
      const updated = [short, ...prev];
      const customOnly = updated.filter(s => !initialShorts.some(is => is.id === s.id));
      localStorage.setItem('diy_custom_shorts', JSON.stringify(customOnly));
      return updated;
    });
  };

  return (
    <AppContext.Provider
      value={{
        videos,
        shorts,
        subscribedChannels,
        likedShorts,
        dislikedShorts,
        toggleSubscribe,
        toggleLikeShort,
        toggleDislikeShort,
        addVideo,
        addShort,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppContextProvider');
  }
  return context;
}
