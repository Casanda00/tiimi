'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';

interface Post {
    id: string;
    content: string;
    author: {
        username: string;
    };
    createdAt: string;
    likesCount: number;
}

export default function ContentPage() {
    const queryClient = useQueryClient();
    const [activeTab, setActiveTab] = useState<'posts' | 'products'>('posts');

    const { data: posts, isLoading: isLoadingPosts } = useQuery({
        queryKey: ['admin', 'posts'],
        queryFn: async () => {
            const response = await api.get('/posts'); // Using existing feed endpoint for now
            return response.data;
        },
        enabled: activeTab === 'posts',
    });

    const deletePostMutation = useMutation({
        mutationFn: async (postId: string) => {
            await api.delete(`/posts/${postId}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin', 'posts'] });
        },
    });

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Content Moderation</h1>

            <div className="mb-6 border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    <button
                        onClick={() => setActiveTab('posts')}
                        className={`${activeTab === 'posts'
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                        Posts
                    </button>
                    <button
                        onClick={() => setActiveTab('products')}
                        className={`${activeTab === 'products'
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                        Products
                    </button>
                </nav>
            </div>

            {activeTab === 'posts' && (
                <div className="space-y-4">
                    {isLoadingPosts ? (
                        <div>Loading posts...</div>
                    ) : (
                        posts?.map((post: Post) => (
                            <div key={post.id} className="bg-white p-6 rounded-lg shadow-sm flex justify-between items-start">
                                <div>
                                    <div className="flex items-center mb-2">
                                        <span className="font-semibold text-gray-900">{post.author.username}</span>
                                        <span className="text-gray-500 text-sm ml-2">
                                            {new Date(post.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-gray-800">{post.content}</p>
                                </div>
                                <button
                                    onClick={() => {
                                        if (confirm('Are you sure you want to delete this post?')) {
                                            deletePostMutation.mutate(post.id);
                                        }
                                    }}
                                    className="text-red-600 hover:text-red-900 text-sm font-medium"
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}

            {activeTab === 'products' && (
                <div className="text-center py-12 text-gray-500">
                    Product moderation coming soon...
                </div>
            )}
        </div>
    );
}
