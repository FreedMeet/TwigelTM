import { Prisma, PrismaClient } from '../../../generated/prisma/client'
import { CreateCommentDto, UpdateCommentDto } from '@shared/schemas/comment.schemas'

type CommentWhere = {
    taskId?: number
    projectId?: number
    docId?: number
    meetingId?: number
}

const commentSelect = {
    id: true,
    text: true,
    updatedAt: true,
    createdAt: true,
    author: {
        select: { id: true, username: true, email: true, avatar: true }
    }
} satisfies Prisma.CommentSelect

export function getComments(prisma: PrismaClient, where: CommentWhere) {
    return prisma.comment.findMany({
        where,
        select: commentSelect,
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
        select: commentSelect,
    })
}

export function updateComment(prisma: PrismaClient, id: number, data: UpdateCommentDto) {
    return prisma.comment.update({
        where: { id },
        data: {
            ...(data.text !== undefined && { text: data.text }),
        },

        select: commentSelect,
    })
}

export function deleteComment(prisma: PrismaClient, id: number) {
    return prisma.comment.delete({ where: { id } })
}
