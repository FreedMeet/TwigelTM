import fp from 'fastify-plugin'
import { PrismaPg } from '@prisma/adapter-pg'
import {PrismaClient} from "../../generated/prisma/client";

export default fp(async app => {
    const connectionString = process.env.DATABASE_URL

    if (!connectionString) {
        throw new Error('DATABASE_URL is not defined')
    }

    const adapter = new PrismaPg({ connectionString })
    const prisma = new PrismaClient({ adapter })

    app.decorate('prisma', prisma)

    app.addHook('onClose', async () => {
        await prisma.$disconnect()
    })
})

declare module 'fastify' {
    interface FastifyInstance {
        prisma: PrismaClient;
    }
}