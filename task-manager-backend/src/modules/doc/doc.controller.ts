import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './doc.service'
import { createDocSchema, updateDocSchema } from "@shared/schemas/doc.schemas";

export async function getDocs(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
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

    if (isNaN(docId)) {
        return reply.status(400).send({ error: 'Invalid ID`s' })
    }

    const doc = await service.getDocById(prisma, docId)

    if (!doc) {
        return reply.status(404).send({ error: 'Document not found' })
    }

    reply.send(doc)
}

export async function createDoc(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId

    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const body = createDocSchema.parse(req.body)
    const task = await service.createDoc(prisma, body, userId, teamspaceId)

    return reply.status(201).send(task)
}


export async function updateDoc(
    req: FastifyRequest<{ Params: { docId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.docId, 10)

    if (isNaN(id)) {
        return reply.status(400).send({ error: 'Invalid doc ID' })
    }

    const body = updateDocSchema.parse(req.body)
    const task = await service.updateDoc(prisma, id, body)
    return reply.send(task)
}


export async function deleteDoc(
    req: FastifyRequest<{ Params: { docId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.docId, 10)

    if (isNaN(id)) {
        return reply.status(400).send({ error: 'Invalid doc ID' })
    }

    await service.deleteDoc(prisma, id)
    return reply.status(204).send()
}
