import request from 'supertest';
import express from 'express';
import jwt from 'jsonwebtoken';
import userRoutes from '../../routes/user.routes';

const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

describe('User Routes', () => {
  const validToken = jwt.sign(
    { id: 'user-123', email: 'test@example.com', role: 'STUDENT' },
    process.env.JWT_SECRET!
  );

  describe('GET /api/users/me', () => {
    it('should return 401 without authentication', async () => {
      const response = await request(app).get('/api/users/me');

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should return 501 with valid authentication', async () => {
      const response = await request(app)
        .get('/api/users/me')
        .set('Authorization', `Bearer ${validToken}`);

      expect(response.status).toBe(501);
      expect(response.body).toHaveProperty('message', 'Not implemented yet');
    });

    it('should return 401 with invalid token', async () => {
      const response = await request(app)
        .get('/api/users/me')
        .set('Authorization', 'Bearer invalid-token');

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('INVALID_TOKEN');
    });
  });

  describe('PUT /api/users/me', () => {
    it('should return 401 without authentication', async () => {
      const response = await request(app)
        .put('/api/users/me')
        .send({ firstName: 'John', lastName: 'Doe' });

      expect(response.status).toBe(401);
    });

    it('should return 501 with valid authentication', async () => {
      const response = await request(app)
        .put('/api/users/me')
        .set('Authorization', `Bearer ${validToken}`)
        .send({ firstName: 'John', lastName: 'Doe' });

      expect(response.status).toBe(501);
      expect(response.body).toHaveProperty('message', 'Not implemented yet');
    });
  });

  describe('GET /api/users/:username', () => {
    it('should return 501 for public profile endpoint', async () => {
      const response = await request(app).get('/api/users/testuser');

      expect(response.status).toBe(501);
      expect(response.body).toHaveProperty('message', 'Not implemented yet');
    });
  });
});
