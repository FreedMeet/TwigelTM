import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './attachment.service'
import { saveFileToDisk, deleteFileFromDisk } from '../upload/upload.service'
import { EntityType } from '@shared/types/enums'

function getEntityId(req: FastifyRequest): number {
    const paramName = req.routeOptions.config.paramName
    if (!paramName) return NaN
    const raw = (req.params as Record<string, string | undefined>)[paramName]
    return parseInt(raw ?? '', 10)
}

export async function getAttachments(
    req: FastifyRequest,
    reply: FastifyReply,
) {
    const prisma = req.server.prisma
    const entity = req.routeOptions.config.entity as EntityType
    const entityId = getEntityId(req)

    if (isNaN(entityId)) return reply.status(400).send({ error: 'Invalid ID' })

    const attachments = await service.getAttachments(prisma, entity, entityId)
    return reply.send(attachments)
}

export async function uploadAttachment(
    req: FastifyRequest,
    reply: FastifyReply,
) {
    const prisma = req.server.prisma
    const entity = req.routeOptions.config.entity as EntityType
    const entityId = getEntityId(req)

    if (isNaN(entityId)) return reply.status(400).send({ error: 'Invalid ID' })

    const file = await req.file()
    if (!file) return reply.status(400).send({ error: 'No file provided' })

    const uploaded = await saveFileToDisk(file)
    const attachment = await service.createAttachment(prisma, entity, entityId, uploaded)

    return reply.status(201).send(attachment)
}

export async function deleteAttachment(
    req: FastifyRequest<{ Params: { attachmentId: string } }>,
    reply: FastifyReply,
) {
    const prisma = req.server.prisma
    const attachmentId = parseInt(req.params.attachmentId, 10)

    if (isNaN(attachmentId)) return reply.status(400).send({ error: 'Invalid attachment ID' })

    const existing = await service.getAttachmentById(prisma, attachmentId)
    if (!existing) return reply.status(404).send({ error: 'Attachment not found' })

    await deleteFileFromDisk(existing.url)
    await service.deleteAttachment(prisma, attachmentId)

    return reply.status(204).send()
}
