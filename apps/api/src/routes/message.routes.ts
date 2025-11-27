import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { messageController } from '../controllers/message.controller';

const router = Router();

// GET /api/messages/conversations
router.get('/conversations', authenticate, messageController.getConversations);

// GET /api/messages/:conversationId
router.get('/:conversationId', authenticate, messageController.getMessages);

// POST /api/messages
router.post('/', authenticate, messageController.sendMessage);

// PUT /api/messages/:id/read
router.put('/:id/read', authenticate, messageController.markAsRead);

export default router;
