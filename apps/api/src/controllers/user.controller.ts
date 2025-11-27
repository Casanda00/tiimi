import { Request, Response } from 'express';
import { PrismaClient } from '@tiimi/database';

const prisma = new PrismaClient();

export const userController = {
  async getProfile(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const user = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          email: true,
          name: true,
          userType: true,
          avatar: true,
          bio: true,
          university: true,
          isVerified: true,
          createdAt: true,
          _count: {
            select: {
              products: true,
              posts: true,
              followers: true,
              following: true,
            },
          },
        },
      });

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ user });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ message: 'Failed to get profile' });
    }
  },

  async updateProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { name, bio, avatar } = req.body;

      const user = await prisma.user.update({
        where: { id: userId },
        data: { name, bio, avatar },
        select: {
          id: true,
          email: true,
          name: true,
          userType: true,
          avatar: true,
          bio: true,
        },
      });

      res.json({ message: 'Profile updated successfully', user });
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ message: 'Failed to update profile' });
    }
  },

  async followUser(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { targetUserId } = req.body;

      if (userId === targetUserId) {
        return res.status(400).json({ message: 'Cannot follow yourself' });
      }

      await prisma.follow.create({
        data: {
          followerId: userId,
          followingId: targetUserId,
        },
      });

      res.json({ message: 'User followed successfully' });
    } catch (error) {
      console.error('Follow user error:', error);
      res.status(500).json({ message: 'Failed to follow user' });
    }
  },

  async unfollowUser(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { targetUserId } = req.body;

      await prisma.follow.deleteMany({
        where: {
          followerId: userId,
          followingId: targetUserId,
        },
      });

      res.json({ message: 'User unfollowed successfully' });
    } catch (error) {
      console.error('Unfollow user error:', error);
      res.status(500).json({ message: 'Failed to unfollow user' });
    }
  },
};
