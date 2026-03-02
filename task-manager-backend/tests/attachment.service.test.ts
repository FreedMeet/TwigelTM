import {describe, it, expect, beforeEach} from 'vitest'
import {mockDeep, DeepMockProxy} from 'vitest-mock-extended'
import {PrismaClient} from "../generated/prisma/client";
import * as service from '../src/modules/attachments/attachment.service'

let prisma: DeepMockProxy<PrismaClient>

beforeEach(() => {
    prisma = mockDeep<PrismaClient>()
})

const mockFile = {
    name: 'file.pdf',
    url: 'https://storage.example.com/file.pdf',
    type: 'application/pdf',
}

const mockAttachment = {
    id: 1,
    name: 'file.pdf',
    url: 'https://storage.example.com/file.pdf',
    type: 'application/pdf',
    createdAt: new Date(),
    projectId: 1,
    taskId: null,
    docId: null,
    meetingId: null,
}

describe('getAttachments', () => {
    it('returns project investments', async () => {
        prisma.attachment.findMany.mockResolvedValue([mockAttachment] as any)

        const result = await service.getAttachments(prisma, 'project', 1)

        expect(prisma.attachment.findMany).toHaveBeenCalledWith({
            where: {projectId: 1},
            orderBy: {createdAt: 'desc'},
        })
        expect(result).toEqual([mockAttachment])
    })

    it('returns task attachments', async () => {
        const taskAttachment = {...mockAttachment, projectId: null, taskId: 5}
        prisma.attachment.findMany.mockResolvedValue([taskAttachment] as any)

        const result = await service.getAttachments(prisma, 'task', 5)

        expect(prisma.attachment.findMany).toHaveBeenCalledWith({
            where: {taskId: 5},
            orderBy: {createdAt: 'desc'},
        })
        expect(result).toEqual([taskAttachment])
    })
})

describe('createAttachment', () => {
    it('creates an attachment for the project', async () => {
        prisma.attachment.create.mockResolvedValue(mockAttachment as any)

        const result = await service.createAttachment(prisma, 'project', 1, mockFile)

        expect(prisma.attachment.create).toHaveBeenCalledWith({
            data: {
                name: mockFile.name,
                url: mockFile.url,
                type: mockFile.type,
                projectId: 1,
            },
        })
        expect(result).toEqual(mockAttachment)
    })

    it('creates an attachment for the task', async () => {
        const taskAttachment = {...mockAttachment, projectId: null, taskId: 3}
        prisma.attachment.create.mockResolvedValue(taskAttachment as any)

        const result = await service.createAttachment(prisma, 'task', 3, mockFile)

        expect(prisma.attachment.create).toHaveBeenCalledWith({
            data: {
                name: mockFile.name,
                url: mockFile.url,
                type: mockFile.type,
                taskId: 3,
            },
        })
        expect(result).toEqual(taskAttachment)
    })
})

describe('getAttachmentById', () => {
    it('returns the attachment by id', async () => {
        prisma.attachment.findUnique.mockResolvedValue(mockAttachment as any)

        const result = await service.getAttachmentById(prisma, 1)

        expect(prisma.attachment.findUnique).toHaveBeenCalledWith({where: {id: 1}})
        expect(result).toEqual(mockAttachment)
    })

    it('returns null if the attachment is not found', async () => {
        prisma.attachment.findUnique.mockResolvedValue(null)

        const result = await service.getAttachmentById(prisma, 99)

        expect(result).toBeNull()
    })
})

describe('deleteAttachment', () => {
    it('deletes attachment by id', async () => {
        prisma.attachment.delete.mockResolvedValue(mockAttachment as any)

        await service.deleteAttachment(prisma, 1)

        expect(prisma.attachment.delete).toHaveBeenCalledWith({where: {id: 1}})
    })
})