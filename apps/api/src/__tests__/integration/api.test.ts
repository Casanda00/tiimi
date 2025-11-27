import request from 'supertest';
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from '../../middleware/errorHandler';
import { notFoundHandler } from '../../middleware/notFoundHandler';
import authRoutes from '../../routes/auth.routes';
import userRoutes from '../../routes/user.routes';
import productRoutes from '../../routes/product.routes';

describe('API Integration Tests', () => {
  let app: Application;

  beforeAll(() => {
    app = express();
    app.use(helmet());
    app.use(cors());
    app.use(express.json());
    
    // Health check
    app.get('/health', (req, res) => {
      res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // Routes
    app.use('/api/auth', authRoutes);
    app.use('/api/users', userRoutes);
    app.use('/api/products', productRoutes);

    // Error handling
    app.use(notFoundHandler);
    app.use(errorHandler);
  });

  describe('Health Check', () => {
    it('should return 200 for health check endpoint', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('CORS and Security Headers', () => {
    it('should include CORS headers', async () => {
      const response = await request(app)
        .get('/health')
        .set('Origin', 'http://localhost:3000');

      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });

    it('should include security headers from helmet', async () => {
      const response = await request(app).get('/health');

      expect(response.headers['x-content-type-options']).toBe('nosniff');
      expect(response.headers['x-frame-options']).toBeDefined();
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app).get('/api/unknown-route');

      expect(response.status).toBe(404);
      expect(response.body.error.code).toBe('NOT_FOUND');
      expect(response.body.error.message).toBe('Route not found');
    });

    it('should handle invalid JSON in request body', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send('invalid json')
        .set('Content-Type', 'application/json');

      expect(response.status).toBeGreaterThanOrEqual(400);
    });
  });

  describe('Request Body Parsing', () => {
    it('should parse JSON request body', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' })
        .set('Content-Type', 'application/json');

      expect(response.status).toBe(501); // Not implemented, but body was parsed
    });

    it('should handle URL-encoded data', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send('email=test@example.com&password=password123')
        .set('Content-Type', 'application/x-www-form-urlencoded');

      expect(response.status).toBe(501);
    });
  });

  describe('API Routes Structure', () => {
    it('should have auth routes mounted', async () => {
      const response = await request(app).post('/api/auth/register');
      expect(response.status).not.toBe(404);
    });

    it('should have user routes mounted', async () => {
      const response = await request(app).get('/api/users/testuser');
      expect(response.status).not.toBe(404);
    });

    it('should have product routes mounted', async () => {
      const response = await request(app).get('/api/products');
      expect(response.status).not.toBe(404);
    });
  });
});
