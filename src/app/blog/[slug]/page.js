import { getPostData, getAllPostSlugs } from '@/lib/posts';
import Link from 'next/link';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import Badge from '@/components/Badge/Badge';
import styles from './page.module.css';

export async function generateStaticParams() {
  const paths = getAllPostSlugs();
  // returns array of { params: { slug: '...' } }
  return paths.map(p => ({
    slug: p.params.slug
  }));
}

export default async function PostPage({ params }) {
  const resolvedParams = await params;
  const post = await getPostData(resolvedParams.slug);

  const categoryColorMap = {
    '技术': 'primary',
    '设计': 'secondary',
    '生活': 'pink',
    '随笔': 'accent',
    '项目': 'info',
  };

  const badgeColor = categoryColorMap[post.category] || 'green';

  return (
    <div className="container">
      {/* Back Button */}
      <div className={styles.backWrapper}>
        <Link href="/" className={`duo-btn ${styles.backBtn}`}>
          <ArrowLeft size={16} className={styles.backIcon} />
          返回首页
        </Link>
      </div>

      {/* Main Post Article */}
      <article className={`duo-card ${styles.article}`}>
        {post.coverImage && (
          <div className={styles.bannerWrapper}>
            <img src={post.coverImage} alt={post.title} className={styles.banner} />
          </div>
        )}

        <div className={styles.header}>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <Calendar size={16} />
              {post.date}
            </span>
            {post.category && (
              <Badge color={badgeColor}>{post.category}</Badge>
            )}
          </div>

          <h1 className={styles.title}>{post.title}</h1>
        </div>

        {/* Markdown Rendered Content */}
        <div 
          className="prose"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }} 
        />

        {/* Tags Footer */}
        {post.tags && post.tags.length > 0 && (
          <div className={styles.tagsFooter}>
            <Tag size={16} className={styles.tagIcon} />
            <div className={styles.tagsList}>
              {post.tags.map((tag) => (
                <span key={tag} className={styles.tagItem}>
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
