import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { productController } from '../controllers/product.controller';

const router = Router();

// GET /api/products
router.get('/', productController.getProducts);

// POST /api/products
router.post('/', authenticate, productController.createProduct);

// GET /api/products/:id
router.get('/:id', productController.getProduct);

// PUT /api/products/:id
router.put('/:id', authenticate, productController.updateProduct);

// DELETE /api/products/:id
router.delete('/:id', authenticate, productController.deleteProduct);

export default router;

// PUT /api/products/:id
router.put('/:id', authenticate, (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// DELETE /api/products/:id
router.delete('/:id', authenticate, (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
