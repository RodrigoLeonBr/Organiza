import request from 'supertest';
import app from '../../server/index.js';

describe('Auth routes', () => {
    it('should reject login with missing fields', async () => {
        const res = await request(app).post('/api/auth/login').send({});
        expect(res.status).toBe(400);
    });
});