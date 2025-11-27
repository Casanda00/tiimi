import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export const transactionController = {
  // GET /api/transactions - Get user transactions
  getTransactions: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user?.id;
      const { page = 1, limit = 20, type, status } = req.query;
      const skip = (Number(page) - 1) * Number(limit);

      // TODO: Implement with Prisma
      // const transactions = await prisma.transaction.findMany({
      //   where: {
      //     OR: [
      //       { buyerId: userId },
      //       { sellerId: userId }
      //     ],
      //     ...(type && { type: type as string }),
      //     ...(status && { status: status as string })
      //   },
      //   include: {
      //     product: true,
      //     buyer: {
      //       select: { id: true, name: true, avatar: true }
      //     },
      //     seller: {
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
      logger.error('Error fetching transactions:', error);
      next(error);
    }
  },

  // POST /api/transactions - Create transaction (buy/borrow)
  createTransaction: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user?.id;
      const { productId, type, returnDate } = req.body;

      if (!productId || !type) {
        return res.status(400).json({
          success: false,
          message: 'Product ID and type are required'
        });
      }

      if (type === 'BORROW' && !returnDate) {
        return res.status(400).json({
          success: false,
          message: 'Return date is required for borrowing'
        });
      }

      // TODO: Implement with Prisma
      // const product = await prisma.product.findUnique({ where: { id: productId } });
      // if (!product || product.status !== 'AVAILABLE') {
      //   return res.status(400).json({
      //     success: false,
      //     message: 'Product not available'
      //   });
      // }
      //
      // const transaction = await prisma.transaction.create({
      //   data: {
      //     buyerId: userId,
      //     sellerId: product.userId,
      //     productId,
      //     type,
      //     amount: product.price,
      //     status: 'PENDING',
      //     ...(type === 'BORROW' && { returnDate: new Date(returnDate) })
      //   }
      // });
      //
      // // Update product status
      // await prisma.product.update({
      //   where: { id: productId },
      //   data: { status: 'RESERVED' }
      // });

      res.status(201).json({
        success: true,
        data: { id: 'transaction-id', productId, type, buyerId: userId },
        message: 'Transaction created successfully'
      });
    } catch (error) {
      logger.error('Error creating transaction:', error);
      next(error);
    }
  },

  // PUT /api/transactions/:id/status - Update transaction status
  updateTransactionStatus: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id;
      const { status } = req.body;

      const validStatuses = ['PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'RETURNED'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status'
        });
      }

      // TODO: Implement with Prisma
      // const transaction = await prisma.transaction.findUnique({
      //   where: { id },
      //   include: { product: true }
      // });
      //
      // if (!transaction) {
      //   return res.status(404).json({ success: false, message: 'Transaction not found' });
      // }
      //
      // // Only seller can accept/reject
      // if ((status === 'ACCEPTED' || status === 'REJECTED') && transaction.sellerId !== userId) {
      //   return res.status(403).json({ success: false, message: 'Unauthorized' });
      // }
      //
      // const updated = await prisma.transaction.update({
      //   where: { id },
      //   data: { status }
      // });
      //
      // // Update product status based on transaction status
      // if (status === 'COMPLETED' || status === 'RETURNED') {
      //   await prisma.product.update({
      //     where: { id: transaction.productId },
      //     data: { status: 'AVAILABLE' }
      //   });
      // } else if (status === 'REJECTED') {
      //   await prisma.product.update({
      //     where: { id: transaction.productId },
      //     data: { status: 'AVAILABLE' }
      //   });
      // }

      res.json({
        success: true,
        data: { id, status },
        message: 'Transaction status updated successfully'
      });
    } catch (error) {
      logger.error('Error updating transaction status:', error);
      next(error);
    }
  },

  // GET /api/transactions/:id - Get single transaction
  getTransaction: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id;

      // TODO: Implement with Prisma
      // const transaction = await prisma.transaction.findFirst({
      //   where: {
      //     id,
      //     OR: [
      //       { buyerId: userId },
      //       { sellerId: userId }
      //     ]
      //   },
      //   include: {
      //     product: true,
      //     buyer: {
      //       select: { id: true, name: true, avatar: true }
      //     },
      //     seller: {
      //       select: { id: true, name: true, avatar: true }
      //     }
      //   }
      // });

      // if (!transaction) {
      //   return res.status(404).json({ success: false, message: 'Transaction not found' });
      // }

      res.json({
        success: true,
        data: { id }
      });
    } catch (error) {
      logger.error('Error fetching transaction:', error);
      next(error);
    }
  }
};
