export interface Video {
  id: string;
  title: string;
  channel: string;
  channelAvatar: string;
  thumbnail: string;
  views: string;
  uploadedAt: string;
  duration: string;
  category: string;
  description: string;
}

export const CATEGORIES = [
  "All",
  "React",
  "Next.js",
  "TypeScript",
  "CSS",
  "AI",
  "Space"
];

export const videos: Video[] = [
  {
    id: "dGcsHMXbSOA",
    title: "React Tutorial for Beginners",
    channel: "Code Academy",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=CodeAcademy",
    thumbnail: "https://i.ytimg.com/vi/dGcsHMXbSOA/hqdefault.jpg",
    views: "540K views",
    uploadedAt: "6 months ago",
    duration: "18:45",
    category: "React",
    description: "Learn the fundamentals of React in this beginner-friendly tutorial. We cover components, props, state, hooks, and how to build a basic application from scratch."
  },
  {
    id: "mTz0GXj8NN0",
    title: "Next.js Crash Course",
    channel: "Traversy Media",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=TraversyMedia",
    thumbnail: "https://i.ytimg.com/vi/mTz0GXj8NN0/hqdefault.jpg",
    views: "1.2M views",
    uploadedAt: "1 year ago",
    duration: "45:12",
    category: "Next.js",
    description: "An in-depth introduction to Next.js including the App Router, Server Components, page routing, dynamic routes, and fetching data from APIs."
  },
  {
    id: "zQnBQ4tB3ZA",
    title: "Learn TypeScript in 50 Minutes",
    channel: "Fireship",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Fireship",
    thumbnail: "https://i.ytimg.com/vi/zQnBQ4tB3ZA/hqdefault.jpg",
    views: "890K views",
    uploadedAt: "8 months ago",
    duration: "10:30",
    category: "TypeScript",
    description: "Get up to speed with TypeScript! Learn about types, interfaces, classes, generics, and how to integrate TypeScript with modern frameworks."
  },
  {
    id: "NCwa_xi0Uuc",
    title: "JavaScript ES6 Features",
    channel: "Tech with Tim",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=TechWithTim",
    thumbnail: "https://i.ytimg.com/vi/NCwa_xi0Uuc/hqdefault.jpg",
    views: "320K views",
    uploadedAt: "4 months ago",
    duration: "25:00",
    category: "TypeScript",
    description: "Master modern JavaScript ES6+ features. We cover let/const, arrow functions, template literals, destructuring, rest/spread operators, and promises."
  },
  {
    id: "jV8B24rSN5o",
    title: "CSS Grid Layout Crash Course",
    channel: "Net Ninja",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=NetNinja",
    thumbnail: "https://i.ytimg.com/vi/jV8B24rSN5o/hqdefault.jpg",
    views: "430K views",
    uploadedAt: "11 months ago",
    duration: "30:15",
    category: "CSS",
    description: "Create complex, responsive web layouts easily using CSS Grid. Learn grid template areas, tracks, sizing, alignment, and responsiveness without media queries."
  },
  {
    id: "NT299zIk2JY",
    title: "Building a YouTube Clone",
    channel: "Clever Programmer",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=CleverProgrammer",
    thumbnail: "https://i.ytimg.com/vi/NT299zIk2JY/hqdefault.jpg",
    views: "2.1M views",
    uploadedAt: "2 years ago",
    duration: "1:45:00",
    category: "React",
    description: "Follow along to build a fully functional YouTube clone using React, TailwindCSS, and mock data. We structure state, layout, and page routing."
  },
  {
    id: "2Ji-clqUYnA",
    title: "AI in 2026: What to Expect",
    channel: "Tech Vision",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=TechVision",
    thumbnail: "https://i.ytimg.com/vi/2Ji-clqUYnA/hqdefault.jpg",
    views: "1.5M views",
    uploadedAt: "2 days ago",
    duration: "12:40",
    category: "AI",
    description: "AI is evolving faster than ever. Let's look at the breakthrough architectures, reasoning agents, and next-generation systems shaping 2026."
  },
  {
    id: "Ke90Tje7VS0",
    title: "React 19 New Features",
    channel: "React News",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=ReactNews",
    thumbnail: "https://i.ytimg.com/vi/Ke90Tje7VS0/hqdefault.jpg",
    views: "780K views",
    uploadedAt: "3 days ago",
    duration: "15:20",
    category: "React",
    description: "React 19 is officially here! Let's explore actions, useTransition hook improvements, the new 'use' hook, ref as a prop, and form actions."
  },
  {
    id: "5QbM6HH2bA4",
    title: "SpaceX Starship Launch",
    channel: "SpaceX",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=SpaceX",
    thumbnail: "https://i.ytimg.com/vi/5QbM6HH2bA4/hqdefault.jpg",
    views: "4.8M views",
    uploadedAt: "1 week ago",
    duration: "8:55",
    category: "Space",
    description: "Relive the incredible test flight of SpaceX Starship. Watch the booster catch at the launch tower and the ship's precision landing in the Indian Ocean."
  },
  {
    id: "1PnVor36_40",
    title: "Best Coding Laptops 2026",
    channel: "Code Review",
    channelAvatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=CodeReview",
    thumbnail: "https://i.ytimg.com/vi/1PnVor36_40/hqdefault.jpg",
    views: "250K views",
    uploadedAt: "5 days ago",
    duration: "14:10",
    category: "AI",
    description: "An updated guide to the absolute best laptops for software engineering, web development, and AI compilation in 2026. We review battery life, performance, and thermals."
  }
];
