import {FastifyReply, FastifyRequest} from 'fastify';
import {z} from 'zod';
import * as service from './user.service';
import {generateAccessToken} from "../../utils/jwt.utils";

type RegisterBody = z.infer<typeof import('./user.routes').registerSchema>;
type LoginBody = z.infer<typeof import('./user.routes').loginSchema>;

export async function registerUser(
    req: FastifyRequest<{ Body: RegisterBody }>,
    reply: FastifyReply
) {
    try {
        const prisma = req.server.prisma;
        const {email, username, password} = req.body;

        const result = await service.registerService({prisma, email, username, password});

        reply.code(201).send({
            id: result.user.id,
            email: result.user.email,
            username: result.user.username,
            accessToken: result.tokens.accessToken,
            refreshToken: result.tokens.refreshToken,
        });
    } catch (err: any) {
        if (err.message?.includes('Unique constraint')) {
            if (err.meta?.target?.includes('email')) {
                return reply.code(409).send({message: 'This email address is already registered.'});
            }
            if (err.meta?.target?.includes('username')) {
                return reply.code(409).send({message: 'This username is already taken.'});
            }
        }

        reply.code(500).send({message: 'Server error during registration'});
    }
}

export async function loginUser(
    req: FastifyRequest<{ Body: LoginBody }>,
    reply: FastifyReply
) {
    try {
        const prisma = req.server.prisma;
        const {email, password} = req.body;

        const result = await service.loginService({prisma, email, password});

        reply.send({
            accessToken: result.tokens.accessToken,
            refreshToken: result.tokens.refreshToken,
            user: {
                id: result.user.id,
                email: result.user.email,
                username: result.user.username,
                avatar: result.user.avatar ?? null,
            },
        });
    } catch (err: any) {
        if (err.message === 'INVALID_CREDENTIALS') {
            return reply.code(401).send({message: 'Incorrect email or password'});
        }
        reply.code(500).send({message: 'Server error during login'});
    }
}

export async function logoutUser(
    req: FastifyRequest,
    reply: FastifyReply
) {
    const prisma = req.server.prisma;

    if (!req.user) {
        return reply.code(401).send({message: 'Unauthorized'});
    }

    try {
        await prisma.user.update({
            where: {id: req.user.userId},
            data: {
                refreshToken: null,
                tokenExpiresAt: null,
            },
        });

        reply.code(200).send({message: 'Logged out successfully'});
    } catch (err) {
        reply.code(500).send({message: 'Server error during logout'});
    }
}

export async function refreshToken(
    req: FastifyRequest<{ Body: { refreshToken: string } }>,
    reply: FastifyReply
) {
    const {refreshToken} = req.body;
    const prisma = req.server.prisma;

    if (!refreshToken) {
        return reply.code(400).send({message: 'Refresh token is required'});
    }

    try {
        const user = await prisma.user.findFirst({
            where: {
                refreshToken,
                tokenExpiresAt: {gte: new Date()},
            },
        });

        if (!user) {
            return reply.code(401).send({message: 'Invalid or expired refresh token'});
        }

        const newAccessToken = generateAccessToken({
            userId: user.id,
            email: user.email,
            username: user.username,
        });

        reply.send({accessToken: newAccessToken});
    } catch (err) {
        reply.code(500).send({message: 'Server error during token refresh'});
    }
}