import { FastifyInstance } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod'; // Импортируй тип
import * as controller from './user.controller';
import { authenticate } from "../../middleware/auth.middleware";
import {
    registerSchema,
    loginSchema,
    refreshSchema,
    loginResponseSchema,
    registerResponseSchema
} from '@shared/schemas/user.schemas'

export default async function userRoutes(fastify: FastifyInstance) {
    const app = fastify.withTypeProvider<ZodTypeProvider>();

    // auth/register
    app.post('/register', {
        schema: {
            body: registerSchema,
            response: {
                201: registerResponseSchema,
            },
        },
    }, controller.registerUser);

    // auth/login
    app.post('/login', {
        schema: {
            body: loginSchema,
            response: {
                200: loginResponseSchema,
            },
        },
    }, controller.loginUser);

    // auth/refresh
    app.post('/refresh', {
        schema: {
            body: refreshSchema,
        },
    }, controller.refreshToken);

    // auth/logout
    app.post('/logout', {
        preHandler: authenticate,
    }, controller.logoutUser);
}
