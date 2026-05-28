import Link from 'next/link';
import Badge from '../Badge/Badge';
import styles from './PostCard.module.css';

export default function PostCard({ post }) {
  const { slug, title, date, excerpt, coverImage, tags, category } = post;

  // Map categories to badge colors
  const categoryColorMap = {
    '技术': 'primary',
    '设计': 'secondary',
    '生活': 'pink',
    '随笔': 'accent',
    '项目': 'info',
  };

  const badgeColor = categoryColorMap[category] || 'green';

  return (
    <article className={`duo-card ${styles.card}`}>
      {coverImage && (
        <div className={styles.coverWrapper}>
          <img src={coverImage} alt={title} className={styles.cover} />
        </div>
      )}
      
      <div className={styles.content}>
        <div className={styles.meta}>
          <time className={styles.date}>{date}</time>
          {category && <Badge color={badgeColor}>{category}</Badge>}
        </div>

        <Link href={`/blog/${slug}`}>
          <h2 className={styles.title}>{title}</h2>
        </Link>

        <p className={styles.excerpt}>{excerpt}</p>

        <div className={styles.tags}>
          {tags && tags.slice(0, 3).map(tag => (
            <span key={tag} className={styles.tag}>#{tag}</span>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href={`/blog/${slug}`} className={`duo-btn duo-btn-primary ${styles.readMore}`}>
            阅读全文
          </Link>
        </div>
      </div>
    </article>
  );
}
