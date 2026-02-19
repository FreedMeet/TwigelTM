import jwt from 'jsonwebtoken';
import {env} from '../config/env';

export interface JwtPayload {
    userId: number;
    email: string;
    username: string;
}

export function generateAccessToken(payload: JwtPayload): string {
    return jwt.sign(
        payload,
        env.jwt.accessSecret,
        {expiresIn: '15m'}
    );
}

export function generateRefreshToken(payload: JwtPayload): string {
    return jwt.sign(
        payload,
        env.jwt.refreshSecret,
        {expiresIn: '30d'}
    );
}

export function verifyAccessToken(token: string): JwtPayload {
    const decoded = jwt.verify(token, env.jwt.accessSecret);

    if (typeof decoded === 'string') {
        throw new Error('Invalid token format');
    }

    return decoded as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
    const decoded = jwt.verify(token, env.jwt.refreshSecret);

    if (typeof decoded === 'string') {
        throw new Error('Invalid token format');
    }

    return decoded as JwtPayload;
}