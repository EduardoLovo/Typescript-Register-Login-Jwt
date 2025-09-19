import { Request, Response, NextFunction } from 'express';
import { ZodError, ZodType } from 'zod';

export const validate =
    (schema: ZodType<any, any>) =>
    (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                return res.status(400).json({
                    message: 'Erro de validação',
                    errors: error.issues.map((issue) => ({
                        field: issue.path[0],
                        message: issue.message,
                    })),
                });
            }

            return res
                .status(500)
                .json({ message: 'Erro interno na validação' });
        }
    };
