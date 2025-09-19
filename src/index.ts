import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import { swaggerSpec } from './config/swagger';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Serve a documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas
app.get('/', (req, res) => {
    res.send('API is running...');
});
app.use('/auth', authRoutes);
app.use('/users', userRoutes);

export default app; // exporta o app para testes

if (process.env.NODE_ENV !== 'test') {
    const PORT = process.env.PORT || 4000;
    app.listen(PORT, () =>
        console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
}
