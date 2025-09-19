import { Router } from 'express';
import { authMiddleware } from '../middlewares/authMiddleware';
import {
    updateProfile,
    deleteAccount,
    getProfile,
} from '../controllers/user.controller';
import { validate } from '../middlewares/validate';
import { updateProfileSchema } from '../validations/userUpdate.schema';

const router = Router();

/**
 * @swagger
 * /auth/me:
 *   get:
 *     summary: Retorna os dados do usuário logado
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil do usuário
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Token não fornecido ou inválido
 *       404:
 *         description: Usuário não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/me', authMiddleware, getProfile);

/**
 * @swagger
 * /auth/me:
 *   put:
 *     summary: Atualiza dados do usuário logado
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateProfileInput'
 *     responses:
 *       200:
 *         description: Perfil atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Dados de entrada inválidos / email duplicado
 *       401:
 *         description: Token não fornecido ou inválido
 *       500:
 *         description: Erro interno do servidor
 */
router.put('/me', authMiddleware, validate(updateProfileSchema), updateProfile);

/**
 * @swagger
 * /auth/me:
 *   delete:
 *     summary: Deleta a conta do usuário logado
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Conta deletada com sucesso
 *       401:
 *         description: Token não fornecido ou inválido
 *       500:
 *         description: Erro interno do servidor
 */
router.delete('/me', authMiddleware, deleteAccount);

export default router;
