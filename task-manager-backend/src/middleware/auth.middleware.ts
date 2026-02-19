import {FastifyRequest, FastifyReply} from 'fastify';
import {verifyAccessToken} from '../utils/jwt.utils';

export async function authenticate(
    req: FastifyRequest,
    reply: FastifyReply
) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
        return reply.code(401).send({message: 'Unauthorized: Missing token'});
    }

    const token = authorization.split(' ')[1];

    if (!token) {
        return reply.code(401).send({message: 'Unauthorized: Invalid token format'});
    }

    try {
        const payload = verifyAccessToken(token);
        req.user = payload;
    } catch (err) {
        return reply.code(401).send({message: 'Invalid or expired token'});
    }
}