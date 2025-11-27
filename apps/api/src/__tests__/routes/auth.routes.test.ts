import request from 'supertest';
import express from 'express';
import authRoutes from '../../routes/auth.routes';

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);

describe('Auth Routes', () => {
  describe('POST /api/auth/register', () => {
    it('should return 501 for not implemented endpoint', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@example.com',
          password: 'password123',
          username: 'testuser',
        });

      expect(response.status).toBe(501);
      expect(response.body).toHaveProperty('message', 'Not implemented yet');
    });
  });

  describe('POST /api/auth/login', () => {
    it('should return 501 for not implemented endpoint', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123',
        });

      expect(response.status).toBe(501);
      expect(response.body).toHaveProperty('message', 'Not implemented yet');
    });
  });

  describe('POST /api/auth/refresh', () => {
    it('should return 501 for not implemented endpoint', async () => {
      const response = await request(app)
        .post('/api/auth/refresh')
        .send({
          refreshToken: 'some-refresh-token',
        });

      expect(response.status).toBe(501);
      expect(response.body).toHaveProperty('message', 'Not implemented yet');
    });
  });

  describe('POST /api/auth/logout', () => {
    it('should return 501 for not implemented endpoint', async () => {
      const response = await request(app)
        .post('/api/auth/logout');

      expect(response.status).toBe(501);
      expect(response.body).toHaveProperty('message', 'Not implemented yet');
    });
  });
});
