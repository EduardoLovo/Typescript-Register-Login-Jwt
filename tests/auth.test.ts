// tests/auth.test.ts
import request from 'supertest';
import app from '../src/index';

describe('Auth validation', () => {
    it('should return 400 and validation errors when payload is invalid', async () => {
        const response = await request(app).post('/auth/register').send({
            name: 'Ed', // muito curto
            email: 'emailinv', // invalido
            password: '123', // senha curta
        });

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('message', 'Erro de validação');
        expect(response.body).toHaveProperty('errors');
        expect(Array.isArray(response.body.errors)).toBe(true);

        const fields = response.body.errors.map((e: any) => e.field);
        expect(fields).toContain('name');
        expect(fields).toContain('email');
        expect(fields).toContain('password');
    });

    it('should succeed with correct payload', async () => {
        const response = await request(app).post('/auth/register').send({
            name: 'Eduardo',
            email: 'eduardo@example.com',
            password: 'senha123',
        });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('token');
        expect(response.body).toHaveProperty('email', 'eduardo@example.com');
        expect(response.body).toHaveProperty('name', 'Eduardo');
        expect(response.body).toHaveProperty('id');
    });
});
