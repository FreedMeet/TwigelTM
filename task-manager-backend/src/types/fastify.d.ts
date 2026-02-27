import { JwtPayload } from '../utils/jwt.utils';
import {PrismaClient} from "../../generated/prisma/client";

declare module 'fastify' {
    interface FastifyRequest {
        user?: JwtPayload
    }

    interface FastifyInstance {
        prisma: PrismaClient
    }

    interface FastifyContextConfig {
        entity?: import('../modules/attachments/attachment.routes').EntityType
        paramName?: string
    }
}