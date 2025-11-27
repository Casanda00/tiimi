import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export const messageController = {
  // GET /api/messages/conversations - Get all conversations
  getConversations: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user?.id;

      // TODO: Implement with Prisma
      // const conversations = await prisma.conversation.findMany({
      //   where: {
      //     participants: {
      //       some: { id: userId }
      //     }
      //   },
      //   include: {
      //     participants: {
      //       select: { id: true, name: true, avatar: true }
      //     },
      //     messages: {
      //       take: 1,
      //       orderBy: { createdAt: 'desc' }
      //     }
      //   },
      //   orderBy: { updatedAt: 'desc' }
      // });

      res.json({
        success: true,
        data: []
      });
    } catch (error) {
      logger.error('Error fetching conversations:', error);
      next(error);
    }
  },

  // GET /api/messages/:conversationId - Get messages in a conversation
  getMessages: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { conversationId } = req.params;
      const { page = 1, limit = 50 } = req.query;
      const skip = (Number(page) - 1) * Number(limit);

      // TODO: Implement with Prisma
      // const messages = await prisma.message.findMany({
      //   where: { conversationId },
      //   include: {
      //     sender: {
      //       select: { id: true, name: true, avatar: true }
      //     }
      //   },
      //   skip,
      //   take: Number(limit),
      //   orderBy: { createdAt: 'desc' }
      // });

      res.json({
        success: true,
        data: [],
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total: 0
        }
      });
    } catch (error) {
      logger.error('Error fetching messages:', error);
      next(error);
    }
  },

  // POST /api/messages - Send message
  sendMessage: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user?.id;
      const { recipientId, content, conversationId } = req.body;

      if (!content) {
        return res.status(400).json({
          success: false,
          message: 'Message content is required'
        });
      }

      // TODO: Implement with Prisma and Socket.io
      // let conversation = conversationId 
      //   ? await prisma.conversation.findUnique({ where: { id: conversationId } })
      //   : await prisma.conversation.findFirst({
      //       where: {
      //         AND: [
      //           { participants: { some: { id: userId } } },
      //           { participants: { some: { id: recipientId } } }
      //         ]
      //       }
      //     });
      //
      // if (!conversation) {
      //   conversation = await prisma.conversation.create({
      //     data: {
      //       participants: {
      //         connect: [{ id: userId }, { id: recipientId }]
      //       }
      //     }
      //   });
      // }
      //
      // const message = await prisma.message.create({
      //   data: {
      //     senderId: userId,
      //     conversationId: conversation.id,
      //     content
      //   }
      // });
      //
      // // Emit via Socket.io
      // io.to(recipientId).emit('new-message', message);

      res.status(201).json({
        success: true,
        data: { id: 'message-id', content, senderId: userId },
        message: 'Message sent successfully'
      });
    } catch (error) {
      logger.error('Error sending message:', error);
      next(error);
    }
  },

  // PUT /api/messages/:id/read - Mark message as read
  markAsRead: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;

      // TODO: Implement with Prisma
      // await prisma.message.update({
      //   where: { id },
      //   data: { read: true }
      // });

      res.json({
        success: true,
        message: 'Message marked as read'
      });
    } catch (error) {
      logger.error('Error marking message as read:', error);
      next(error);
    }
  }
};
