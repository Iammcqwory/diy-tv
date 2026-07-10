# 🎬 DIY-TV — Your YouTube Clone, Deconstructed

Hey Makori! This is your deep-dive guide into the DIY-TV project — a YouTube-inspired video platform built from scratch with Next.js. Think of this document as a backstage pass. We'll walk through *why* things are built the way they are, how all the moving pieces connect, and the real lessons from building it.

---

## 🏗️ The Big Picture — What Is This Thing?

DIY-TV is a **single-page application** (SPA) that mimics the core YouTube experience:

- A **homepage** with a video grid and category filter pills
- A **Shorts shelf** (those vertical, TikTok-style clips)
- A **full watch page** with video player, comments, and suggested videos
- A **search page** with results
- A **trending page**
- **Upload and share modals**
- A **collapsible sidebar** with navigation

It's not connected to a real backend — all the data lives in local JSON files. This is a *frontend-first* project. Think of it like building a beautiful car body before worrying about the engine.

---

## 🧱 Tech Stack — Why These Tools?

| Technology | Version | Why We Chose It |
|---|---|---|
| **Next.js** | 16.x | React framework with routing, SSR, and great DX |
| **React** | 19.x | The UI library — components, state, the whole deal |
| **TypeScript** | 5.x | Catches bugs before they happen. Like spell-check for code |
| **CSS Modules** | Built-in | Scoped styles that don't leak. No class name collisions |
| **Inter (Google Font)** | Via `next/font` | Clean, modern typography that loads fast |

### Why Next.js instead of plain React?

Imagine React is a set of LEGO bricks. Next.js is the instruction manual *plus* the table to build on. It gives you:

- **File-based routing** — Drop a file in `/app/watch/page.tsx` and boom, you have a `/watch` route. No router config needed.
- **Server Components** — The layout renders on the server first, so users see content faster.
- **Built-in optimizations** — Font loading, image handling, code splitting... it just works.

### Why CSS Modules instead of Tailwind?

CSS Modules let you write normal CSS but scoped to each component. Your `.videoCard` class in `VideoCard` won't clash with `.videoCard` in another component. It's like each component gets its own private namespace.

We went with this over Tailwind because the YouTube-style UI has a lot of custom, pixel-precise styling (dark theme, gradients, custom scrollbars) that reads more naturally as proper CSS than as a chain of utility classes.

---

## 📂 Project Structure — The Map

```
frontend/
├── src/app/
│   ├── layout.tsx          ← The "shell" wrapping every page
│   ├── page.tsx            ← Homepage (video grid + categories)
│   ├── page.module.css     ← ALL the styles (one big design system)
│   ├── globals.css         ← CSS reset + custom properties
│   │
│   ├── components/
│   │   ├── Header.tsx      ← Top bar (logo, search, icons)
│   │   ├── Sidebar.tsx     ← Left navigation panel
│   │   ├── VideoCard.tsx   ← Individual video thumbnail card
│   │   ├── ShortsShelf.tsx ← Horizontal Shorts carousel
│   │   ├── ShortsPlayer.tsx← Full-screen Shorts viewer
│   │   ├── WatchActions.tsx← Like/dislike/share buttons
│   │   ├── WatchComments.tsx← Comment section
│   │   ├── ShareModal.tsx  ← Share dialog
│   │   └── UploadModal.tsx ← Upload dialog
│   │
│   ├── context/
│   │   └── AppContext.tsx  ← Global state (videos, sidebar, theme)
│   │
│   ├── data/
│   │   ├── videos.json     ← All video metadata
│   │   └── shorts.json     ← All shorts metadata
│   │
│   ├── search/page.tsx     ← /search route
│   ├── shorts/page.tsx     ← /shorts route
│   ├── trending/page.tsx   ← /trending route
│   └── watch/page.tsx      ← /watch?v=xxx route
│
├── public/                  ← Static assets (images, thumbnails)
├── package.json
└── next.config.ts
```

### How It All Connects

Think of the app like a Russian nesting doll:

1. **`layout.tsx`** is the outermost shell. It wraps *everything* in `<AppContextProvider>`, sets up the font, and provides the Header + Sidebar + main content area.

2. **`AppContext.tsx`** is the brain. It holds all the shared state: the video list, shorts list, sidebar collapsed/expanded, dark mode toggle, search query, etc. Any component can tap into this brain via `useApp()`.

3. **Each `page.tsx`** is the actual content that changes as you navigate. The homepage shows the video grid. The watch page shows the player. But they all live *inside* the layout shell.

4. **Components** are reusable building blocks. `VideoCard` doesn't care if it's on the homepage or the trending page — it just renders a thumbnail, title, and metadata.

---

## 🧠 Key Architectural Decisions

### 1. One Big CSS Module vs. Many Small Ones

Most of the styles live in `page.module.css`. Why? Because the YouTube UI has deeply interconnected styles — the sidebar width affects the main content area, the header height affects everything below it, category pills need to know about the video grid's spacing.

By keeping them in one file, we avoid import chains and make the design system coherent. The tradeoff? The file is large (~600 lines). For a bigger team, you'd split it. For a solo project, this is actually easier to maintain.

**Lesson:** Don't over-architect your CSS structure until you need to. A single well-organized file beats 30 tiny files that import each other.

### 2. Context API for State (Not Redux, Not Zustand)

We used React's built-in `useContext` + `useState` for global state. Why not Redux?

Because the state is simple: a list of videos, a boolean for sidebar, a string for search. Redux would be like using a forklift to move a chair. Context API is the right tool here.

**Lesson:** Pick the lightest tool that solves your problem. You can always upgrade later.

### 3. Client Components with `'use client'`

Almost all our components are client components (they have `'use client'` at the top). This is because they use interactive features: `useState`, `useEffect`, `onClick`, etc.

The `layout.tsx` is a *server component* — it doesn't use `'use client'`. This means the shell renders on the server first, which is faster for initial page load.

**Lesson:** In Next.js App Router, think of server components as the "skeleton" and client components as the "muscles." The skeleton loads first and fast; the muscles add interactivity.

### 4. Dynamic Categories From Data

Instead of hardcoding category pills like `["All", "React", "Next.js", ...]`, we compute them dynamically:

```typescript
const dynamicCategories = [
  "All",
  ...Array.from(new Set([
    ...videos.map(v => v.category),
    ...shorts.map(s => s.category)
  ]))
];
```

This means if you add a video with category "Rust" to the JSON, the pill appears automatically. No code change needed.

**Lesson:** Derive state from data whenever possible. Don't duplicate information.

---

## 🐛 Bugs We Hit & How We Fixed Them

### Bug #1: Hydration Mismatch

**What happened:** The dreaded "Hydration failed because the server rendered HTML didn't match the client" error.

**Why:** Some components were generating different HTML on the server vs. the client. This happens when you use things like `Math.random()`, `Date.now()`, or browser APIs that don't exist on the server.

**The fix:** We added `suppressHydrationWarning` to the `<html>` and `<body>` tags in `layout.tsx`, and made sure interactive components that depend on browser state are properly marked as client components.

**The deeper lesson:** Hydration mismatches are Next.js's way of saying "the server painted one picture, but the client expected a different one." The root cause is almost always using browser-only APIs in code that runs on the server. The fix is either:
- Move that code into a `useEffect` (which only runs on the client)
- Use `'use client'` to make the whole component client-only
- Use `suppressHydrationWarning` as a last resort

### Bug #2: Category Banner Was Scrolling When It Shouldn't

**What happened:** The horizontal category pills banner (All, React, Next.js, etc.) was dynamic but behaved unpredictably — scroll arrows showing when they shouldn't, content not updating.

**The fix:** We refactored the banner to use a `ResizeObserver` and proper scroll event listeners:

```typescript
useEffect(() => {
  const container = scrollContainerRef.current;
  if (container) {
    container.addEventListener("scroll", checkScrollLimits);
    const resizeObserver = new ResizeObserver(() => checkScrollLimits());
    resizeObserver.observe(container);
    return () => {
      container.removeEventListener("scroll", checkScrollLimits);
      resizeObserver.disconnect();
    };
  }
}, [dynamicCategories.length]);
```

**Lesson:** When you're tracking DOM dimensions (scroll position, element width), always use `ResizeObserver` instead of polling. It's the browser's built-in way of saying "hey, this element changed size."

### Bug #3: Vercel Deployment Failed — "Vulnerable Version of Next.js"

**What happened:** The build succeeded but Vercel rejected the deployment because Next.js 15.3.5 had known security vulnerabilities.

**The fix:** Upgraded to Next.js 16.x:
```bash
npm install next@latest --legacy-peer-deps
```

**Lesson:** Vercel enforces security policies on deployments. Always keep your framework up to date, especially before deploying. The `--legacy-peer-deps` flag is sometimes needed when packages haven't updated their peer dependency declarations yet — it tells npm "I know what I'm doing, install it anyway."

---

## 🎨 Design Decisions Worth Noting

### The Dark Theme

The entire app uses a YouTube-dark aesthetic. Key CSS custom properties in `globals.css`:

```css
:root {
  --bg-primary: #0f0f0f;
  --bg-secondary: #272727;
  --text-primary: #f1f1f1;
  --text-secondary: #aaa;
}
```

Everything references these variables, so switching to a light theme would mean changing ~10 lines.

### The Scrolling Category Pills

This is one of the most technically interesting parts. The category pills scroll horizontally with:
- Fade masks on the edges (CSS gradients)
- Arrow buttons that appear/disappear based on scroll position
- Smooth scrolling with `scrollBy({ behavior: "smooth" })`

It mimics YouTube's exact behavior and is a great example of how much engineering goes into something that "looks simple."

### Responsive Sidebar

The sidebar has two states: expanded (showing icons + labels) and collapsed (icons only). This is controlled by a boolean in AppContext and toggled by the hamburger menu in the header. The main content area adjusts its `margin-left` accordingly — a CSS transition makes it feel smooth.

---

## 🚀 Deployment Pipeline

```
Local Code → Git Push → GitHub → Vercel Auto-Deploy → Live URL
```

1. You make changes locally
2. `git add . && git commit -m "..."` stages and commits
3. `git push origin master` sends to GitHub
4. Vercel detects the push and auto-builds
5. If the build passes, it goes live

The Vercel project is connected to the GitHub repo `Iammcqwory/diy-tv`. Every push triggers a new deployment.

**Production URL:** https://frontend-3p0mla7iy-makoribrianjnrgmailcoms-projects.vercel.app

---

## 💡 Key Lessons for Future You

### 1. Start with the data model
Before writing a single component, define your data shape. Our `videos.json` and `shorts.json` drove every UI decision. When the data is clean, the UI writes itself.

### 2. CSS Modules > Global CSS for components
Global CSS is fine for resets and custom properties. But component styles should be scoped. The day you have two components with a `.container` class, you'll thank yourself.

### 3. Context API is underrated
Everyone reaches for Redux or Zustand immediately. For apps with < 10 pieces of global state, `useContext` + `useState` is perfect. Less boilerplate, fewer dependencies, easier to understand.

### 4. Always test the production build before deploying
`npm run build` locally catches issues that `npm run dev` hides. Dev mode is forgiving; production mode is strict. Get used to building before pushing.

### 5. How good engineers think
Good engineers don't write code first — they write *questions* first:
- What data do I need?
- What's the simplest architecture that works?
- Where will this break?
- What's the user going to see first?

Then they write the minimum code to answer those questions. Everything else is noise.

---

## 📚 Technologies to Explore Next

| What | Why |
|---|---|
| **Supabase / Firebase** | Add a real backend with auth, database, and storage |
| **Next.js Image component** | Replace `<img>` tags for automatic optimization |
| **Framer Motion** | Add smooth page transitions and micro-animations |
| **next-auth** | User authentication (sign in, profiles) |
| **Vercel Analytics** | See how users interact with your live site |

---

*Built with 🎯 focus and ☕ caffeine. Keep shipping, Makori.*
