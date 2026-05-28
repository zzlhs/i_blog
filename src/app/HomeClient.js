'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LayoutGrid, AlignJustify, BookOpen } from 'lucide-react';
import PostCard from '@/components/PostCard/PostCard';
import Badge from '@/components/Badge/Badge';
import styles from './HomeClient.module.css';

export default function HomeClient({ allPosts, categories }) {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('全部');

  const filteredPosts = selectedCategory === '全部'
    ? allPosts
    : allPosts.filter(post => post.category === selectedCategory);

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>近期文章</h1>
        <p className={styles.subtitle}>记录所思、所想、所做，分享技术与设计的美好。</p>
      </header>

      <div className={styles.controls}>
        <div className={styles.tabsScroll}>
          <div className={styles.tabs}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`duo-btn ${styles.tabBtn} ${selectedCategory === cat ? styles.activeTab : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="layout-toggle">
          <button
            className={`layout-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
          >
            <LayoutGrid size={18} />
          </button>
          <button
            className={`layout-toggle-btn ${viewMode === 'timeline' ? 'active' : ''}`}
            onClick={() => setViewMode('timeline')}
            aria-label="Timeline view"
          >
            <AlignJustify size={18} />
          </button>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyEmoji}>📭</div>
          <h3>暂无文章</h3>
          <p>该分类下还没有文章，换个分类看看吧～</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className={styles.grid}>
          {filteredPosts.map(post => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="timeline">
          {filteredPosts.map((post) => {
            const categoryColorMap = {
              '技术': 'primary',
              '设计': 'secondary',
              '生活': 'pink',
              '随笔': 'accent',
              '项目': 'info',
            };
            const dotColor = categoryColorMap[post.category] || 'green';
            return (
              <div key={post.slug} className="timeline-item">
                <div className={`timeline-dot timeline-dot-${dotColor}`}>
                  <BookOpen className="timeline-dot-icon" />
                </div>
                <div className="duo-card" style={{ padding: '20px' }}>
                  <div className="timeline-date">{post.date}</div>
                  <Link href={`/blog/${post.slug}`}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '8px', cursor: 'pointer' }}>{post.title}</h3>
                  </Link>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px' }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    {post.category && <Badge color={dotColor}>{post.category}</Badge>}
                    {post.tags && post.tags.slice(0, 3).map(tag => (
                      <span key={tag} style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
