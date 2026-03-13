import Fastify from 'fastify'
import prismaPlugin from './plugins/prisma'
import cors from '@fastify/cors';
import teamspaceRoutes from "./modules/teamspace/teamspace.routes";
import userRoutes from "./modules/user/user.routes";
import { invitationRoutes } from "./modules/invitation/invitation.routes";
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod'

export function buildApp() {
    const app = Fastify({ logger: true })

    app.setValidatorCompiler(validatorCompiler)
    app.setSerializerCompiler(serializerCompiler)

    // Register CORS first, before anything else
    app.register(cors, {
        origin: (origin, cb) => {
            // Allow all origins in development
            cb(null, true);
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true,
        preflight: true,
        strictPreflight: false,
    });

    app.register(import('./plugins/multipart'))
    app.register(prismaPlugin)

    app.register(teamspaceRoutes, { prefix: 'api/teamspaces' })
    app.register(userRoutes, { prefix: 'api/auth' });
    app.register(invitationRoutes, { prefix: 'api/invitations' })

    app.get('/health', async () => ({ status: 'ok' }))

    return app
}
