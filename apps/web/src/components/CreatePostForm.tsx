'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useFeed } from '@/hooks/useFeed';

export default function CreatePostForm() {
  const [content, setContent] = useState('');
  const [media, setMedia] = useState<File | null>(null);
  const { createPost, isCreating } = useFeed();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('content', content);
    if (media) {
      formData.append('media', media);
    }

    createPost(formData, {
      onSuccess: () => {
        setContent('');
        setMedia(null);
      },
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
          rows={3}
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        
        <div className="mt-4 flex items-center justify-between">
          <div>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setMedia(e.target.files?.[0] || null)}
              className="hidden"
              id="media-upload"
            />
            <label
              htmlFor="media-upload"
              className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              📷 Add Photo/Video
            </label>
            {media && (
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                {media.name}
              </span>
            )}
          </div>
          
          <Button type="submit" disabled={isCreating || !content.trim()}>
            {isCreating ? 'Posting...' : 'Post'}
          </Button>
        </div>
      </form>
    </div>
  );
}
