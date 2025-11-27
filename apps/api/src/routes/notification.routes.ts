import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { notificationController } from '../controllers/notification.controller';

const router = Router();

// GET /api/notifications
router.get('/', authenticate, notificationController.getNotifications);

// PUT /api/notifications/:id/read
router.put('/:id/read', authenticate, notificationController.markAsRead);

// PUT /api/notifications/read-all
router.put('/read-all', authenticate, notificationController.markAllAsRead);

// DELETE /api/notifications/:id
router.delete('/:id', authenticate, notificationController.deleteNotification);

export default router;
