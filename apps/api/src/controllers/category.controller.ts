import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

export const categoryController = {
  // GET /api/categories - Get all categories
  getCategories: async (req: Request, res: Response, next: NextFunction) => {
    try {
      // TODO: Implement with Prisma
      // const categories = await prisma.category.findMany({
      //   include: {
      //     _count: {
      //       select: { products: true }
      //     }
      //   },
      //   orderBy: { name: 'asc' }
      // });

      // Predefined categories for student marketplace
      const categories = [
        { id: '1', name: 'Textbooks', slug: 'textbooks', icon: '📚' },
        { id: '2', name: 'Electronics', slug: 'electronics', icon: '💻' },
        { id: '3', name: 'Furniture', slug: 'furniture', icon: '🪑' },
        { id: '4', name: 'Clothing', slug: 'clothing', icon: '👕' },
        { id: '5', name: 'Sports Equipment', slug: 'sports', icon: '⚽' },
        { id: '6', name: 'Music Instruments', slug: 'music', icon: '🎸' },
        { id: '7', name: 'Art Supplies', slug: 'art', icon: '🎨' },
        { id: '8', name: 'Kitchen Items', slug: 'kitchen', icon: '🍳' },
        { id: '9', name: 'Bikes & Transport', slug: 'transport', icon: '🚲' },
        { id: '10', name: 'Other', slug: 'other', icon: '📦' }
      ];

      res.json({
        success: true,
        data: categories
      });
    } catch (error) {
      logger.error('Error fetching categories:', error);
      next(error);
    }
  },

  // GET /api/categories/:slug - Get category by slug
  getCategory: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { slug } = req.params;

      // TODO: Implement with Prisma
      // const category = await prisma.category.findUnique({
      //   where: { slug },
      //   include: {
      //     products: {
      //       where: { status: 'AVAILABLE' },
      //       take: 20,
      //       orderBy: { createdAt: 'desc' }
      //     }
      //   }
      // });

      // if (!category) {
      //   return res.status(404).json({ success: false, message: 'Category not found' });
      // }

      res.json({
        success: true,
        data: { slug, name: 'Category Name', products: [] }
      });
    } catch (error) {
      logger.error('Error fetching category:', error);
      next(error);
    }
  }
};
