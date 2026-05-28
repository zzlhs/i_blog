import { getSortedPostsData } from '@/lib/posts';
import HomeClient from './HomeClient';

export default function HomePage() {
  const allPosts = getSortedPostsData();
  const categories = ['全部', ...new Set(allPosts.map(post => post.category).filter(Boolean))];

  return (
    <div className="container">
      <HomeClient allPosts={allPosts} categories={categories} />
    </div>
  );
}
