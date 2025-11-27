import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useFeedStore } from '@/lib/store';

export function useFeed() {
  const queryClient = useQueryClient();
  const { posts, setPosts, addPost, removePost } = useFeedStore();

  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const response = await api.get('/posts');
      setPosts(response.data);
      return response.data;
    },
  });

  const createPostMutation = useMutation({
    mutationFn: async (postData: FormData) => {
      const response = await api.post('/posts', postData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    },
    onSuccess: (newPost) => {
      addPost(newPost);
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const deletePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      await api.delete(`/posts/${postId}`);
      return postId;
    },
    onSuccess: (postId) => {
      removePost(postId);
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const likePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      const response = await api.post(`/posts/${postId}/like`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  return {
    posts: data || posts,
    isLoading,
    error,
    createPost: createPostMutation.mutate,
    deletePost: deletePostMutation.mutate,
    likePost: likePostMutation.mutate,
    isCreating: createPostMutation.isPending,
  };
}
