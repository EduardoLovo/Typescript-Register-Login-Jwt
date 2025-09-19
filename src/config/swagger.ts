// src/config/swagger.ts
import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'User API',
            version: '1.0.0',
            description: 'API para autenticação e gerenciamento de usuário',
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Token JWT no formato: "Bearer <token>"',
                },
            },
        },
        tags: [
            { name: 'Auth', description: 'Endpoints de autenticação' },
            { name: 'User', description: 'Endpoints de usuário' },
        ],
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 4000}`,
            },
        ],
    },
    apis: ['./src/routes/*.ts'], // ou o caminho que você usa para rotas
};

export const swaggerSpec = swaggerJSDoc(swaggerOptions);
