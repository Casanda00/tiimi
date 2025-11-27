import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { transactionController } from '../controllers/transaction.controller';

const router = Router();

// GET /api/transactions
router.get('/', authenticate, transactionController.getTransactions);

// POST /api/transactions
router.post('/', authenticate, transactionController.createTransaction);

// GET /api/transactions/:id
router.get('/:id', authenticate, transactionController.getTransaction);

// PUT /api/transactions/:id/status
router.put('/:id/status', authenticate, transactionController.updateTransactionStatus);

export default router;
