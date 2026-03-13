import { PrismaClient } from '../../../generated/prisma/client'
import { CreateCommentDto, UpdateCommentDto } from '@shared/schemas/comment.schemas'

type CommentWhere = {
    taskId?: number
    projectId?: number
    docId?: number
    meetingId?: number
}

const commentInclude = {
    author: {
        select: { id: true, username: true, avatar: true }
    }
}

export function getComments(prisma: PrismaClient, where: CommentWhere) {
    return prisma.comment.findMany({
        where,
        include: commentInclude,
        orderBy: { createdAt: 'asc' },
    })
}

export function createComment(
    prisma: PrismaClient,
    data: CreateCommentDto,
    authorId: number,
    where: CommentWhere
) {
    return prisma.comment.create({
        data: {
            text: data.text,
            authorId,
            ...where,
        },
        include: commentInclude,
    })
}

export function updateComment(prisma: PrismaClient, id: number, data: UpdateCommentDto) {
    return prisma.comment.update({
        where: { id },
        data: {
            ...(data.text !== undefined && { text: data.text }),
        },
        include: commentInclude,
    })
}

export function deleteComment(prisma: PrismaClient, id: number) {
    return prisma.comment.delete({ where: { id } })
}
