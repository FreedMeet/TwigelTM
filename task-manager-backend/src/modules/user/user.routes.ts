import {FastifyInstance} from 'fastify';
import {z} from 'zod';
import {zodToJsonSchema} from 'zod-to-json-schema';
import * as controller from './user.controller';
import {authenticate} from "../../middleware/auth.middleware";

export const registerSchema = z.object({
    email: z.email({message: 'Incorrect email'}),
    username: z.string().min(3, {message: 'Username must be at least 3 characters long'}).max(30),
    password: z.string().min(8, {message: 'Password must be at least 8 characters long'}),
});

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1),
});

const refreshSchema = z.object({
    refreshToken: z.string().min(1),
});

export default async function userRoutes(fastify: FastifyInstance) {
    //auth/register
    fastify.post('/register', {
        schema: {
            body: zodToJsonSchema(registerSchema as any),
            response: {
                201: {
                    type: 'object',
                    properties: {
                        id: {type: 'number'},
                        email: {type: 'string'},
                        username: {type: 'string'},
                        accessToken: {type: 'string'},
                        refreshToken: {type: 'string'},
                    },
                    required: ['id', 'email', 'username', 'accessToken', 'refreshToken'],
                },
            },
        },
    }, controller.registerUser);

    //auth/login
    fastify.post('/login', {
        schema: {
            body: zodToJsonSchema(loginSchema as any),
            response: {
                200: {
                    type: 'object',
                    properties: {
                        accessToken: {type: 'string'},
                        refreshToken: {type: 'string'},
                        user: {
                            type: 'object',
                            properties: {
                                id: {type: 'number'},
                                email: {type: 'string'},
                                username: {type: 'string'},
                                avatar: {type: ['string', 'null']},
                            },
                        },
                    },
                    required: ['accessToken', 'refreshToken', 'user'],
                },
            },
        },
    }, controller.loginUser);

    //auth/refresh
    fastify.post('/refresh', {
        schema: {
            body: zodToJsonSchema(refreshSchema as any),
        },
    }, controller.refreshToken);

    //auth/logout
    fastify.post('/logout', {
        preHandler: authenticate,
    }, controller.logoutUser);
}