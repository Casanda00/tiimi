'use client';

import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface Post {
  id: string;
  content: string;
  mediaUrl?: string;
  mediaType?: string;
  likes: number;
  shares: number;
  views: number;
  createdAt: string;
  user: {
    id: string;
    username: string;
    firstName: string;
    lastName: string;
    avatar?: string;
  };
  comments: Array<{
    id: string;
    content: string;
    user: {
      username: string;
    };
  }>;
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  return (
    <Card className="overflow-hidden">
      {/* User Header */}
      <div className="p-4 flex items-center gap-3">
        {post.user.avatar ? (
          <img
            src={post.user.avatar}
            alt={post.user.username}
            className="w-10 h-10 rounded-full"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
            {post.user.firstName[0]}{post.user.lastName[0]}
          </div>
        )}
        <div>
          <p className="font-semibold">
            {post.user.firstName} {post.user.lastName}
          </p>
          <p className="text-sm text-gray-500">@{post.user.username}</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Media */}
      {post.mediaUrl && (
        <div className="relative bg-black">
          {post.mediaType === 'video' ? (
            <video
              src={post.mediaUrl}
              controls
              className="w-full max-h-96 mx-auto"
            />
          ) : (
            <img
              src={post.mediaUrl}
              alt="Post media"
              className="w-full max-h-96 object-contain"
            />
          )}
        </div>
      )}

      {/* Actions */}
      <div className="p-4 flex items-center gap-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          className={liked ? 'text-red-500' : ''}
        >
          <span className="mr-1">{liked ? '❤️' : '🤍'}</span>
          {likeCount}
        </Button>
        
        <Button variant="ghost" size="sm">
          <span className="mr-1">💬</span>
          {post.comments.length}
        </Button>
        
        <Button variant="ghost" size="sm">
          <span className="mr-1">📤</span>
          {post.shares}
        </Button>
        
        <div className="ml-auto text-sm text-gray-500">
          {post.views} views
        </div>
      </div>

      {/* Comments Preview */}
      {post.comments.length > 0 && (
        <div className="px-4 pb-4 border-t pt-3">
          <p className="text-sm font-semibold mb-2">Comments</p>
          {post.comments.slice(0, 2).map((comment) => (
            <div key={comment.id} className="text-sm mb-1">
              <span className="font-semibold">@{comment.user.username}</span>{' '}
              {comment.content}
            </div>
          ))}
          {post.comments.length > 2 && (
            <Button variant="link" size="sm" className="p-0 h-auto text-blue-600">
              View all {post.comments.length} comments
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
