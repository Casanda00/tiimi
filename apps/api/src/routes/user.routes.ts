import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { userController } from '../controllers/user.controller';

const router = Router();

// GET /api/users/me - moved to auth routes as /api/auth/me

// PUT /api/users/me
router.put('/me', authenticate, userController.updateProfile);

// GET /api/users/:id
router.get('/:id', userController.getProfile);

// POST /api/users/follow
router.post('/follow', authenticate, userController.followUser);

// POST /api/users/unfollow
router.post('/unfollow', authenticate, userController.unfollowUser);

export default router;

export default router;
