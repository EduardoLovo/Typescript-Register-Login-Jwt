// src/@types/swagger-jsdoc.d.ts

declare module 'swagger-jsdoc' {
    interface InfoObject {
        title: string;
        version: string;
        description?: string;
        termsOfService?: string;
        contact?: {
            name?: string;
            url?: string;
            email?: string;
        };
        license?: {
            name: string;
            url?: string;
        };
    }

    interface ServerObject {
        url: string;
        description?: string;
    }

    interface SwaggerJsdocOptions {
        definition: {
            openapi: string;
            info: InfoObject;
            servers?: ServerObject[];
            // Outros campos opcionais conforme OpenAPI spec...
            components?: Record<string, any>;
            tags?: Array<{ name: string; description?: string }>;
        };
        apis: string[];
        // Possíveis outras opções:
        failOnErrors?: boolean;
        // qualquer outro que swagger-jsdoc define
        [key: string]: any;
    }

    function swaggerJsdoc(options: SwaggerJsdocOptions): any;

    export = swaggerJsdoc;
}
