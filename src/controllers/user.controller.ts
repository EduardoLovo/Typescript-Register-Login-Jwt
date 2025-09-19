import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { updateProfileSchema } from '../validations/userUpdate.schema';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export const getProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, createdAt: true },
        });

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        return res.json(user);
    } catch (error) {
        return res.status(500).json({ message: 'Erro ao buscar perfil' });
    }
};

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;

        // validar dados
        const parsed = updateProfileSchema.parse(req.body);

        const dataToUpdate: any = {};

        if (parsed.name !== undefined) dataToUpdate.name = parsed.name;
        if (parsed.email !== undefined) {
            // opcional: verificar se email novo já existe
            const existingUser = await prisma.user.findUnique({
                where: { email: parsed.email },
            });
            if (existingUser && existingUser.id !== userId) {
                return res
                    .status(400)
                    .json({ message: 'Email já usado por outro usuário' });
            }
            dataToUpdate.email = parsed.email;
        }
        if (parsed.password !== undefined) {
            const hashedPass = await bcrypt.hash(parsed.password, 10);
            dataToUpdate.password = hashedPass;
        }

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: dataToUpdate,
            select: { id: true, name: true, email: true, createdAt: true },
        });

        return res.json({
            message: 'Perfil atualizado com sucesso',
            user: updatedUser,
        });
    } catch (error: any) {
        console.error('Erro no updateProfile:', error);
        return res.status(500).json({ message: 'Erro ao atualizar perfil' });
    }
};

export const deleteAccount = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;

        await prisma.user.delete({ where: { id: userId } });

        return res.status(200).json({ message: 'Conta deletada com sucesso' });
    } catch (error: any) {
        console.error('Erro no deleteAccount:', error);
        return res.status(500).json({ message: 'Erro ao deletar conta' });
    }
};
