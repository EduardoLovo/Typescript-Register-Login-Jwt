// tests/userProfile.test.ts
import request from 'supertest';
import app from '../src/index';
import { PrismaClient } from '@prisma/client/extension';

const prisma = new PrismaClient();

describe('Perfil /me', () => {
    let token: string;

    beforeAll(async () => {
        // registrar usuário
        const res = await request(app).post('/auth/register').send({
            name: 'Teste',
            email: 'teste@exemplo.com',
            password: 'senha123',
        });
        token = res.body.token;
    });

    it('Deve retornar 400 em update com body inválido', async () => {
        const res = await request(app)
            .put('/auth/me')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Ed', email: 'emailinvalido' }); // dados errados
        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty('message', 'Erro de validação');
        expect(Array.isArray(res.body.errors)).toBe(true);
    });

    it('Deve atualizar perfil com dados válidos', async () => {
        const res = await request(app)
            .put('/auth/me')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Novo Nome', email: 'novoemail@exemplo.com' });
        expect(res.status).toBe(200);
        expect(res.body.user).toHaveProperty('name', 'Novo Nome');
        expect(res.body.user).toHaveProperty('email', 'novoemail@exemplo.com');
    });

    it('Deve deletar conta', async () => {
        const res = await request(app)
            .delete('/auth/me')
            .set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty(
            'message',
            'Conta deletada com sucesso'
        );
        // opcional: verificar se não existe mais no banco
        const user = await prisma.user.findUnique({
            where: { email: 'novoemail@exemplo.com' },
        });
        expect(user).toBeNull();
    });
});
