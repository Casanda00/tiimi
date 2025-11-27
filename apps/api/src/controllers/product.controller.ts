import { Request, Response } from 'express';
import { PrismaClient } from '@tiimi/database';

const prisma = new PrismaClient();

export const productController = {
  async createProduct(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const {
        title,
        description,
        price,
        categoryId,
        condition,
        images,
        availability,
      } = req.body;

      const product = await prisma.product.create({
        data: {
          title,
          description,
          price: parseFloat(price),
          sellerId: userId,
          categoryId,
          condition,
          images,
          availability,
        },
        include: {
          seller: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          category: true,
        },
      });

      res.status(201).json({
        message: 'Product created successfully',
        product,
      });
    } catch (error) {
      console.error('Create product error:', error);
      res.status(500).json({ message: 'Failed to create product' });
    }
  },

  async getProducts(req: Request, res: Response) {
    try {
      const {
        page = '1',
        limit = '20',
        categoryId,
        availability,
        minPrice,
        maxPrice,
        search,
      } = req.query;

      const pageNum = parseInt(page as string);
      const limitNum = parseInt(limit as string);
      const skip = (pageNum - 1) * limitNum;

      const where: any = {};

      if (categoryId) where.categoryId = categoryId;
      if (availability) where.availability = availability;
      if (minPrice || maxPrice) {
        where.price = {};
        if (minPrice) where.price.gte = parseFloat(minPrice as string);
        if (maxPrice) where.price.lte = parseFloat(maxPrice as string);
      }
      if (search) {
        where.OR = [
          { title: { contains: search as string, mode: 'insensitive' } },
          { description: { contains: search as string, mode: 'insensible' } },
        ];
      }

      const [products, total] = await Promise.all([
        prisma.product.findMany({
          where,
          skip,
          take: limitNum,
          include: {
            seller: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
            category: true,
          },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.product.count({ where }),
      ]);

      res.json({
        products,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      });
    } catch (error) {
      console.error('Get products error:', error);
      res.status(500).json({ message: 'Failed to get products' });
    }
  },

  async getProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const product = await prisma.product.findUnique({
        where: { id },
        include: {
          seller: {
            select: {
              id: true,
              name: true,
              avatar: true,
              isVerified: true,
            },
          },
          category: true,
        },
      });

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      res.json({ product });
    } catch (error) {
      console.error('Get product error:', error);
      res.status(500).json({ message: 'Failed to get product' });
    }
  },

  async updateProduct(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { id } = req.params;
      const updateData = req.body;

      // Check ownership
      const existingProduct = await prisma.product.findUnique({
        where: { id },
      });

      if (!existingProduct) {
        return res.status(404).json({ message: 'Product not found' });
      }

      if (existingProduct.sellerId !== userId) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      const product = await prisma.product.update({
        where: { id },
        data: updateData,
        include: {
          seller: {
            select: {
              id: true,
              name: true,
              avatar: true,
            },
          },
          category: true,
        },
      });

      res.json({ message: 'Product updated successfully', product });
    } catch (error) {
      console.error('Update product error:', error);
      res.status(500).json({ message: 'Failed to update product' });
    }
  },

  async deleteProduct(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { id } = req.params;

      // Check ownership
      const product = await prisma.product.findUnique({
        where: { id },
      });

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      if (product.sellerId !== userId) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      await prisma.product.delete({ where: { id } });

      res.json({ message: 'Product deleted successfully' });
    } catch (error) {
      console.error('Delete product error:', error);
      res.status(500).json({ message: 'Failed to delete product' });
    }
  },
};
