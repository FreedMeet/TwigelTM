import {PrismaClient} from "../../../generated/prisma/client";
import bcrypt from 'bcryptjs';
import {randomBytes} from 'crypto';
import {generateAccessToken} from "../../utils/jwt.utils";

interface RegisterInput {
    prisma: PrismaClient
    email: string;
    username: string;
    password: string;
}

interface LoginInput {
    prisma: PrismaClient
    email: string;
    password: string;
}

export async function registerService({prisma, email, username, password}: RegisterInput) {
    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
        data: {
            email: email.toLowerCase().trim(),
            username: username.trim(),
            passwordHash,
            isActive: true,
            settings: {},
            createdAt: new Date(),
        },
        select: {
            id: true,
            email: true,
            username: true,
            avatar: true,
        },
    });

    await prisma.teamspace.create({
        data: {
            name: `${username.trim()}'s space`,
            isPrivate: true,
            users: {
                connect: {id: user.id},
            },
            userRoles: {
                create: {
                    userId: user.id,
                    role: 'admin',
                },
            },
        },
    });

    const accessToken = generateAccessToken({
        userId: user.id,
        email: user.email,
        username: user.username,
    });

    const refreshToken = randomBytes(32).toString('hex');
    const tokenExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await prisma.user.update({
        where: {id: user.id},
        data: {
            refreshToken,
            tokenExpiresAt,
        },
    });

    return {
        user,
        tokens: {accessToken, refreshToken},
    };
}

export async function loginService({prisma, email, password}: LoginInput) {

    const user = await prisma.user.findUnique({
        where: {email: email.toLowerCase().trim()},
        select: {
            id: true,
            email: true,
            username: true,
            avatar: true,
            passwordHash: true,
            isActive: true,
        },
    });

    if (!user || !user.isActive || !user.passwordHash) {
        throw new Error('INVALID_CREDENTIALS');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
        throw new Error('INVALID_CREDENTIALS');
    }

    const accessToken = generateAccessToken({
        userId: user.id,
        email: user.email,
        username: user.username,
    });

    const refreshToken = randomBytes(32).toString('hex');
    const tokenExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await prisma.user.update({
        where: {id: user.id},
        data: {
            refreshToken,
            tokenExpiresAt,
            lastLoginAt: new Date(),
        },
    });

    return {
        user: {
            id: user.id,
            email: user.email,
            username: user.username,
            avatar: user.avatar,
        },
        tokens: {accessToken, refreshToken},
    };
}