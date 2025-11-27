'use client';

import { useFeed } from '@/hooks/useFeed';
import { PostCard } from '@/components/PostCard';
import CreatePostForm from '@/components/CreatePostForm';

export default function FeedPage() {
  const { posts, isLoading } = useFeed();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Feed</h1>
      
      <CreatePostForm />

      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No posts yet. Be the first to share something!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
