import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { postController } from '../controllers/post.controller';

const router = Router();

// GET /api/posts (feed)
router.get('/', postController.getFeed);

// POST /api/posts
router.post('/', authenticate, postController.createPost);

// GET /api/posts/:id
router.get('/:id', postController.getPost);

// POST /api/posts/:id/like
router.post('/:id/like', authenticate, postController.likePost);

// DELETE /api/posts/:id/like
router.delete('/:id/like', authenticate, postController.unlikePost);

// POST /api/posts/:id/comment
router.post('/:id/comment', authenticate, postController.commentOnPost);

// DELETE /api/posts/:id
router.delete('/:id', authenticate, postController.deletePost);

export default router;

// DELETE /api/posts/:id
router.delete('/:id', authenticate, (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// POST /api/posts/:id/like
router.post('/:id/like', authenticate, (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
