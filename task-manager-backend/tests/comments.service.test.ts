import {describe, it, expect, beforeEach} from 'vitest'
import {mockDeep, DeepMockProxy} from 'vitest-mock-extended'
import {PrismaClient} from "../generated/prisma/client"
import * as service from '../src/modules/comments/comments.service'

let prisma: DeepMockProxy<PrismaClient>

beforeEach(() => {
    prisma = mockDeep<PrismaClient>()
})

const mockAuthor = {id: 1, username: 'john', avatar: null}

const mockComment = {
    id: 1,
    text: 'Good work!',
    authorId: 1,
    author: mockAuthor,
    taskId: 5,
    projectId: null,
    docId: null,
    meetingId: null,
    createdAt: new Date(),
    updatedAt: new Date(),
}

const commentInclude = {
    author: {
        select: {id: true, username: true, avatar: true}
    }
}

describe('getComments', () => {
    it('returns task comments', async () => {
        prisma.comment.findMany.mockResolvedValue([mockComment] as any)

        const result = await service.getComments(prisma, {taskId: 5})

        expect(prisma.comment.findMany).toHaveBeenCalledWith({
            where: {taskId: 5},
            include: commentInclude,
            orderBy: {createdAt: 'asc'},
        })
        expect(result).toEqual([mockComment])
    })

    it('returns project comments', async () => {
        const projectComment = {...mockComment, taskId: null, projectId: 3}
        prisma.comment.findMany.mockResolvedValue([projectComment] as any)

        const result = await service.getComments(prisma, {projectId: 3})

        expect(prisma.comment.findMany).toHaveBeenCalledWith({
            where: {projectId: 3},
            include: commentInclude,
            orderBy: {createdAt: 'asc'},
        })
        expect(result).toEqual([projectComment])
    })

    it('returns an empty array if there are no comments', async () => {
        prisma.comment.findMany.mockResolvedValue([])

        const result = await service.getComments(prisma, {taskId: 99})

        expect(result).toEqual([])
    })
})


describe('createComment', () => {
    it('creates a comment on the task', async () => {
        prisma.comment.create.mockResolvedValue(mockComment as any)

        const result = await service.createComment(
            prisma,
            {text: 'Good work!'},
            1,
            {taskId: 5}
        )

        expect(prisma.comment.create).toHaveBeenCalledWith({
            data: {
                text: 'Good work!',
                authorId: 1,
                taskId: 5,
            },
            include: commentInclude,
        })
        expect(result).toEqual(mockComment)
    })

    it('creates a comment on the document', async () => {
        const docComment = {...mockComment, taskId: null, docId: 7}
        prisma.comment.create.mockResolvedValue(docComment as any)

        await service.createComment(prisma, {text: 'Good doc!'}, 1, {docId: 7})

        expect(prisma.comment.create).toHaveBeenCalledWith({
            data: {
                text: 'Good doc!',
                authorId: 1,
                docId: 7,
            },
            include: commentInclude,
        })
    })
})

describe('updateComment', () => {
    it('updates the comment text', async () => {
        const updatedComment = {...mockComment, text: 'Changed text'}
        prisma.comment.update.mockResolvedValue(updatedComment as any)

        const result = await service.updateComment(prisma, 1, {text: 'Changed text'})

        expect(prisma.comment.update).toHaveBeenCalledWith({
            where: {id: 1},
            data: {text: 'Changed text'},
            include: commentInclude,
        })
        expect(result).toEqual(updatedComment)
    })

    it('does not update the text if it is not transmitted', async () => {
        prisma.comment.update.mockResolvedValue(mockComment as any)

        await service.updateComment(prisma, 1, {})

        expect(prisma.comment.update).toHaveBeenCalledWith({
            where: {id: 1},
            data: {},
            include: commentInclude,
        })
    })
})

describe('deleteComment', () => {
    it('deletes comment by id', async () => {
        prisma.comment.delete.mockResolvedValue(mockComment as any)

        await service.deleteComment(prisma, 1)

        expect(prisma.comment.delete).toHaveBeenCalledWith({
            where: {id: 1},
        })
    })

    it('calls delete only once', async () => {
        prisma.comment.delete.mockResolvedValue(mockComment as any)

        await service.deleteComment(prisma, 1)

        expect(prisma.comment.delete).toHaveBeenCalledTimes(1)
    })
})