import Fastify from 'fastify'
import prismaPlugin from './plugins/prisma'
import docsRoutes from "./modules/doc/doc.routes";
import cors from '@fastify/cors';
import meetingsRoutes from "./modules/meetings/meetings.routes";
import teamspaceRoutes from "./modules/teamspace/teamspace.routes";
import userRoutes from "./modules/user/user.routes";


export function buildApp() {
    const app = Fastify({logger: true})

    app.register(import('./plugins/multipart'))

    app.register(cors, {
        origin: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true,
    });

    app.register(prismaPlugin)

    app.register(teamspaceRoutes, {prefix: '/teamspaces'})
    app.register(userRoutes, {prefix: '/auth'});

    app.get('/health', async () => ({status: 'ok'}))

    return app
}
