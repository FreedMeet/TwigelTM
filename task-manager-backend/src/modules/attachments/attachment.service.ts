import { PrismaClient } from '../../../generated/prisma/client'
import { UploadedFile } from '../upload/upload.service'

type EntityType = 'project' | 'task' | 'doc' | 'meeting'

interface EntityForeignKey {
    projectId?: number
    taskId?: number
    docId?: number
    meetingId?: number
}

function buildForeignKey(entity: EntityType, entityId: number): EntityForeignKey {
    return { [`${entity}Id`]: entityId } as EntityForeignKey
}

export function getAttachments(prisma: PrismaClient, entity: EntityType, entityId: number) {
    return prisma.attachment.findMany({
        where: buildForeignKey(entity, entityId),
        orderBy: { createdAt: 'desc' },
    })
}

export function createAttachment(
    prisma: PrismaClient,
    entity: EntityType,
    entityId: number,
    file: UploadedFile,
) {
    return prisma.attachment.create({
        data: {
            name: file.name,
            url: file.url,
            type: file.type,
            ...buildForeignKey(entity, entityId),
        },
    })
}

export function getAttachmentById(prisma: PrismaClient, id: number) {
    return prisma.attachment.findUnique({ where: { id } })
}

export function deleteAttachment(prisma: PrismaClient, id: number) {
    return prisma.attachment.delete({ where: { id } })
}