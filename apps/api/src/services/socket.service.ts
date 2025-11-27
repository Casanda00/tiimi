import { Server as HTTPServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { logger } from '../utils/logger';
import { prisma } from '@tiimi/database';

interface AuthenticatedSocket extends Socket {
  userId?: string;
}

export class SocketService {
  private io: Server;
  private userSockets: Map<string, string> = new Map(); // userId -> socketId

  constructor(server: HTTPServer) {
    this.io = new Server(server, {
      cors: {
        origin: env.FRONTEND_URL || 'http://localhost:3000',
        credentials: true,
      },
    });

    this.setupMiddleware();
    this.setupEventHandlers();
  }

  private setupMiddleware() {
    this.io.use((socket: AuthenticatedSocket, next) => {
      const token = socket.handshake.auth.token;
      
      if (!token) {
        return next(new Error('Authentication error'));
      }

      try {
        const decoded = jwt.verify(token, env.JWT_SECRET) as { userId: string };
        socket.userId = decoded.userId;
        next();
      } catch (error) {
        next(new Error('Authentication error'));
      }
    });
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket: AuthenticatedSocket) => {
      const userId = socket.userId!;
      logger.info(`User connected: ${userId}`);
      
      // Store user socket mapping
      this.userSockets.set(userId, socket.id);

      // Join user's personal room
      socket.join(`user:${userId}`);

      // Handle new message
      socket.on('send_message', async (data) => {
        try {
          const { receiverId, content } = data;

          const message = await prisma.message.create({
            data: {
              senderId: userId,
              receiverId,
              content,
            },
            include: {
              sender: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          });

          // Send to receiver
          this.io.to(`user:${receiverId}`).emit('new_message', message);
          
          // Send back to sender as confirmation
          socket.emit('message_sent', message);

          // Create notification for receiver
          await prisma.notification.create({
            data: {
              userId: receiverId,
              type: 'NEW_MESSAGE',
              content: `New message from ${message.sender.name}`,
              relatedId: message.id,
            },
          });

          this.io.to(`user:${receiverId}`).emit('new_notification', {
            type: 'NEW_MESSAGE',
            content: `New message from ${message.sender.name}`,
          });
        } catch (error) {
          logger.error('Error sending message:', error);
          socket.emit('error', { message: 'Failed to send message' });
        }
      });

      // Handle typing indicator
      socket.on('typing', (data) => {
        const { receiverId, isTyping } = data;
        this.io.to(`user:${receiverId}`).emit('user_typing', {
          userId,
          isTyping,
        });
      });

      // Handle post interactions
      socket.on('post_liked', async (data) => {
        try {
          const { postId, postAuthorId } = data;

          if (postAuthorId !== userId) {
            await prisma.notification.create({
              data: {
                userId: postAuthorId,
                type: 'POST_LIKE',
                content: 'Someone liked your post',
                relatedId: postId,
              },
            });

            this.io.to(`user:${postAuthorId}`).emit('new_notification', {
              type: 'POST_LIKE',
              content: 'Someone liked your post',
            });
          }
        } catch (error) {
          logger.error('Error handling post like:', error);
        }
      });

      // Handle disconnect
      socket.on('disconnect', () => {
        logger.info(`User disconnected: ${userId}`);
        this.userSockets.delete(userId);
      });
    });
  }

  public sendNotification(userId: string, notification: any) {
    this.io.to(`user:${userId}`).emit('new_notification', notification);
  }

  public sendToUser(userId: string, event: string, data: any) {
    this.io.to(`user:${userId}`).emit(event, data);
  }

  public broadcast(event: string, data: any) {
    this.io.emit(event, data);
  }
}
