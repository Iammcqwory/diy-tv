import { videos } from "../data/videos";
import Link from "next/link";
import styles from "../page.module.css";

interface SearchParams {
  q?: string;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const resolvedParams = await searchParams;
  const query = resolvedParams.q || "";

  // Search logic
  const searchResults = videos.filter(
    (video) =>
      video.title.toLowerCase().includes(query.toLowerCase()) ||
      video.channel.toLowerCase().includes(query.toLowerCase()) ||
      video.category.toLowerCase().includes(query.toLowerCase()) ||
      video.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.searchPageContainer}>
      <h2 className={styles.searchResultsHeader}>
        {searchResults.length > 0
          ? `Search results for "${query}"`
          : `No results found for "${query}"`}
      </h2>

      {searchResults.length > 0 ? (
        <div className={styles.searchGrid}>
          {searchResults.map((video) => (
            <Link
              key={video.id}
              href={`/watch?v=${video.id}`}
              className={styles.searchCardLink}
            >
              <div className={styles.searchCard}>
                <div className={styles.searchThumbnailContainer}>
                  <img src={video.thumbnail} alt={video.title} className={styles.searchThumbnail} />
                  <span className={styles.searchDuration}>{video.duration}</span>
                </div>
                <div className={styles.searchInfo}>
                  <h3 className={styles.searchTitle}>{video.title}</h3>
                  <div className={styles.searchMeta}>
                    <span>{video.views}</span>
                    <span className={styles.bulletSeparator}>•</span>
                    <span>{video.uploadedAt}</span>
                  </div>
                  <div className={styles.searchChannel}>
                    <img
                      src={video.channelAvatar}
                      alt={video.channel}
                      className={styles.searchChannelAvatar}
                    />
                    <span className={styles.searchChannelName}>{video.channel}</span>
                  </div>
                  <p className={styles.searchDescription}>{video.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <svg viewBox="0 0 24 24" className={styles.emptyIcon}>
            <path d="M20.87 20.17l-5.59-5.59C16.35 13.35 17 11.75 17 10c0-3.87-3.13-7-7-7s-7 3.13-7 7 3.13 7 7 7c1.75 0 3.35-.65 4.58-1.71l5.59 5.59.7-.71zM10 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
          </svg>
          <h3>No tutorials matched your search</h3>
          <p>Try searching for general keywords like &quot;React&quot;, &quot;CSS&quot;, &quot;TypeScript&quot;, or &quot;AI&quot;.</p>
        </div>
      )}
    </div>
  );
}