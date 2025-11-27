import { Request, Response } from 'express';
import { PrismaClient } from '@tiimi/database';

const prisma = new PrismaClient();

export const postController = {
  async createPost(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { content, mediaUrl, mediaType } = req.body;

      const post = await prisma.post.create({
        data: {
          authorId: userId,
          content,
          mediaUrl,
          mediaType,
        },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true,
              isVerified: true,
            },
          },
        },
      });

      res.status(201).json({
        message: 'Post created successfully',
        post,
      });
    } catch (error) {
      console.error('Create post error:', error);
      res.status(500).json({ message: 'Failed to create post' });
    }
  },

  async getFeed(req: Request, res: Response) {
    try {
      const userId = (req as any).user?.userId;
      const { page = '1', limit = '20' } = req.query;

      const pageNum = parseInt(page as string);
      const limitNum = parseInt(limit as string);
      const skip = (pageNum - 1) * limitNum;

      const [posts, total] = await Promise.all([
        prisma.post.findMany({
          skip,
          take: limitNum,
          include: {
            author: {
              select: {
                id: true,
                name: true,
                avatar: true,
                isVerified: true,
              },
            },
            _count: {
              select: {
                likes: true,
                comments: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.post.count(),
      ]);

      res.json({
        posts,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      });
    } catch (error) {
      console.error('Get feed error:', error);
      res.status(500).json({ message: 'Failed to get feed' });
    }
  },

  async getPost(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const post = await prisma.post.findUnique({
        where: { id },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true,
              isVerified: true,
            },
          },
          comments: {
            include: {
              author: {
                select: {
                  id: true,
                  name: true,
                  avatar: true,
                },
              },
            },
            orderBy: { createdAt: 'desc' },
          },
          _count: {
            select: {
              likes: true,
              comments: true,
            },
          },
        },
      });

      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      res.json({ post });
    } catch (error) {
      console.error('Get post error:', error);
      res.status(500).json({ message: 'Failed to get post' });
    }
  },

  async likePost(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { id } = req.params;

      await prisma.like.create({
        data: {
          userId,
          postId: id,
        },
      });

      res.json({ message: 'Post liked successfully' });
    } catch (error) {
      console.error('Like post error:', error);
      res.status(500).json({ message: 'Failed to like post' });
    }
  },

  async unlikePost(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { id } = req.params;

      await prisma.like.deleteMany({
        where: {
          userId,
          postId: id,
        },
      });

      res.json({ message: 'Post unliked successfully' });
    } catch (error) {
      console.error('Unlike post error:', error);
      res.status(500).json({ message: 'Failed to unlike post' });
    }
  },

  async commentOnPost(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { id } = req.params;
      const { content } = req.body;

      const comment = await prisma.comment.create({
        data: {
          authorId: userId,
          postId: id,
          content,
        },
        include: {
          author: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
        },
      });

      res.status(201).json({
        message: 'Comment added successfully',
        comment,
      });
    } catch (error) {
      console.error('Comment on post error:', error);
      res.status(500).json({ message: 'Failed to add comment' });
    }
  },

  async deletePost(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { id } = req.params;

      const post = await prisma.post.findUnique({ where: { id } });

      if (!post) {
        return res.status(404).json({ message: 'Post not found' });
      }

      if (post.authorId !== userId) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      await prisma.post.delete({ where: { id } });

      res.json({ message: 'Post deleted successfully' });
    } catch (error) {
      console.error('Delete post error:', error);
      res.status(500).json({ message: 'Failed to delete post' });
    }
  },
};
