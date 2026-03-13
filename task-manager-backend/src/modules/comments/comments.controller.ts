import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './comments.service'
import { createCommentSchema, updateCommentSchema } from "@shared/schemas/comment.schemas";

type EntityParams = {
    taskId?: string
    projectId?: string
    docId?: string
    meetingId?: string
}

function parseEntityParam(params: EntityParams) {
    if (params.taskId) return { taskId: parseInt(params.taskId, 10) }
    if (params.projectId) return { projectId: parseInt(params.projectId, 10) }
    if (params.docId) return { docId: parseInt(params.docId, 10) }
    if (params.meetingId) return { meetingId: parseInt(params.meetingId, 10) }
    return null
}

export async function getComments(
    req: FastifyRequest<{ Params: EntityParams }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const where = parseEntityParam(req.params)

    if (!where) return reply.status(400).send({ error: 'Invalid entity params' })

    const comments = await service.getComments(prisma, where)
    reply.send(comments)
}

export async function createComment(
    req: FastifyRequest<{ Params: EntityParams }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId
    const where = parseEntityParam(req.params)

    if (!where) return reply.status(400).send({ error: 'Invalid entity params' })

    const body = createCommentSchema.parse(req.body)
    const comment = await service.createComment(prisma, body, userId, where)
    return reply.status(201).send(comment)
}

export async function updateComment(
    req: FastifyRequest<{ Params: EntityParams & { commentId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId
    const commentId = parseInt(req.params.commentId, 10)

    if (isNaN(commentId)) return reply.status(400).send({ error: 'Invalid comment ID' })

    const existing = await prisma.comment.findUnique({ where: { id: commentId } })
    if (!existing) return reply.status(404).send({ error: 'Comment not found' })
    if (existing.authorId !== userId) return reply.status(403).send({ error: 'Forbidden' })

    const body = updateCommentSchema.parse(req.body)
    const comment = await service.updateComment(prisma, commentId, body)
    return reply.send(comment)
}

export async function deleteComment(
    req: FastifyRequest<{ Params: EntityParams & { commentId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId
    const commentId = parseInt(req.params.commentId, 10)

    if (isNaN(commentId)) return reply.status(400).send({ error: 'Invalid comment ID' })

    const existing = await prisma.comment.findUnique({ where: { id: commentId } })
    if (!existing) return reply.status(404).send({ error: 'Comment not found' })
    if (existing.authorId !== userId) return reply.status(403).send({ error: 'Forbidden' })

    await service.deleteComment(prisma, commentId)
    return reply.status(204).send()
}
