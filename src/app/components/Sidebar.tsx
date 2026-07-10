'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../page.module.css";
import { useApp } from "../context/AppContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { subscribedChannels } = useApp();

  const primaryLinks = [
    {
      name: "Home",
      href: "/",
      icon: (
        <svg viewBox="0 0 24 24" className={styles.sidebarIcon}>
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: "Shorts",
      href: "/shorts",
      icon: (
        <svg viewBox="0 0 24 24" className={styles.sidebarIcon}>
          <path d="M10 14.65v-5.3L15 12l-5 2.65z" fill="currentColor" />
          <path d="M17.77 10.32c-.77-.32-1.2-.5-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25z" fill="var(--accent-red)" />
        </svg>
      ),
    },
    {
      name: "Trending",
      href: "/trending",
      icon: (
        <svg viewBox="0 0 24 24" className={styles.sidebarIcon}>
          <path d="M17.53 11.2c-.23-.3-.5-.56-.76-.82-.65-.6-1.4-1.03-2.03-1.66-1.46-1.46-1.78-3.87-.85-5.72-.03-.02-.06-.05-.1-.05-.08-.02-.17-.02-.25-.02-1.92.1-3.66 1-4.8 2.4-1.23 1.5-1.47 3.52-.77 5.23.03.07.07.15.1.22l-.12-.08c-.7-.57-1.1-1.43-1.17-2.38-.02-.22-.03-.45-.02-.68 0-.04-.02-.08-.05-.1-.08-.06-.18-.04-.24.03-1.8 2.02-2.3 4.98-1.2 7.5 1 2.3 3.4 3.7 5.9 3.7 2.2 0 4.3-1.1 5.5-2.9 1.2-1.8 1.2-4.1-.15-5.9z" fill="currentColor" />
        </svg>
      ),
    },
  ];

  const libraryLinks = [
    {
      name: "Library",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" className={styles.sidebarIcon}>
          <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0-2-.9-2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12z" fill="currentColor" />
        </svg>
      ),
      disabled: true,
    },
    {
      name: "History",
      href: "#",
      icon: (
        <svg viewBox="0 0 24 24" className={styles.sidebarIcon}>
          <path d="M11.9 2.0C6.5 2.0 2.0 6.5 2.0 12.0s4.5 10.0 9.9 10.0c4.3 0 8.0-2.8 9.3-6.7h-2.1c-1.1 2.8-3.9 4.8-7.2 4.8-4.3 0-7.9-3.5-7.9-7.9s3.5-7.9 7.9-7.9c2.4 0 4.5 1.1 5.9 2.8l-2.9 2.9h6.3V3.8l-2.4 2.4C16.9 4.1 14.6 2.0 11.9 2.0zm-.9 5.6v5.4l4.6 2.7.8-1.3-3.9-2.3V7.6h-1.5z" fill="currentColor" />
        </svg>
      ),
      disabled: true,
    },
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.sidebarNav}>
        <ul className={styles.sidebarList}>
          {primaryLinks.map((link) => (
            <li
              key={link.name}
              className={`${styles.sidebarItem} ${
                pathname === link.href ? styles.active : ""
              }`}
            >
              <Link href={link.href} className={styles.sidebarLink}>
                {link.icon}
                <span className={styles.sidebarLabel}>{link.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.sidebarDivider} />

        <ul className={styles.sidebarList}>
          {libraryLinks.map((link) => (
            <li
              key={link.name}
              className={`${styles.sidebarItem} ${link.disabled ? styles.sidebarItemDisabled : ""}`}
            >
              <div className={styles.sidebarLink}>
                {link.icon}
                <span className={styles.sidebarLabel}>{link.name}</span>
              </div>
            </li>
          ))}
        </ul>

        {/* Dynamic Subscriptions Section */}
        <div className={styles.sidebarDivider} />
        <div style={{ padding: "0 16px 8px 16px", fontSize: "0.85rem", fontWeight: "bold", color: "var(--text-secondary)" }}>
          Subscriptions
        </div>
        <ul className={styles.sidebarList}>
          {subscribedChannels.size > 0 ? (
            Array.from(subscribedChannels).map((channel) => (
              <li key={channel} className={styles.sidebarItem}>
                <div className={styles.sidebarLink} style={{ gap: '12px', padding: '8px 16px' }}>
                  <img
                    src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${channel}`}
                    alt={channel}
                    style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--pill-bg)' }}
                  />
                  <span className={styles.sidebarLabel} style={{ fontSize: '0.88rem' }}>{channel}</span>
                </div>
              </li>
            ))
          ) : (
            <div style={{ padding: "0 16px", fontSize: "0.8rem", color: "var(--text-secondary)", fontStyle: "italic" }}>
              No subscriptions yet
            </div>
          )}
        </ul>
      </nav>
    </aside>
  );
}