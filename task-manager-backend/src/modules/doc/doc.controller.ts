import {FastifyRequest, FastifyReply} from 'fastify'
import * as service from './doc.service'

export async function getDocs(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({error: 'Invalid teamspace ID'})
    }

    const docs = await service.getDocs(prisma, teamspaceId)

    reply.send(docs)
}

export async function getDocById(
    req: FastifyRequest<{ Params: { teamspaceId: string, docId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const docId = parseInt(req.params.docId, 10)
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(docId) && isNaN(teamspaceId)) {
        return reply.status(400).send({error: 'Invalid ID`s'})
    }

    const doc = await service.getDocById(prisma, teamspaceId, docId)

    if (!doc) {
        return reply.status(404).send({error: 'Document not found'})
    }

    reply.send(doc)
}