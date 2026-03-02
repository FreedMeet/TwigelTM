import {describe, it, expect, beforeEach} from 'vitest'
import {mockDeep, DeepMockProxy} from 'vitest-mock-extended'
import {PrismaClient, UserRole} from "../generated/prisma/client";
import * as service from '../src/modules/members/members.service'

let prisma: DeepMockProxy<PrismaClient>

beforeEach(() => {
    prisma = mockDeep<PrismaClient>()
})

describe('getMembers', () => {
    it('returns a list of teamspace members', async () => {
        const mockMembers = [
            { id: 1, teamspaceId: 1, userId: 1, role: UserRole.admin, user: { id: 1, email: 'test@test.com' } },
        ]

        prisma.teamspaceUsersRole.findMany.mockResolvedValue(mockMembers as any)

        const result = await service.getMembers(prisma, 1)

        expect(prisma.teamspaceUsersRole.findMany).toHaveBeenCalledWith({
            where: { teamspaceId: 1 },
            include: { user: true },
        })
        expect(result).toEqual(mockMembers)
    })
})

describe('addMember', () => {
    it('adds a participant with the required role', async () => {
        const mockMember = { id: 1, teamspaceId: 1, userId: 2, role: UserRole.editor }

        prisma.teamspaceUsersRole.create.mockResolvedValue(mockMember as any)

        const result = await service.addMember(prisma, 1, 2, UserRole.editor)

        expect(prisma.teamspaceUsersRole.create).toHaveBeenCalledWith({
            data: { teamspaceId: 1, userId: 2, role: UserRole.editor },
            include: { user: true },
        })
        expect(result).toEqual(mockMember)
    })
})

describe('updateMemberRole', () => {
    it('updates the role of participant', async () => {
        const mockMember = { id: 1, teamspaceId: 1, userId: 2, role: UserRole.viewer }

        prisma.teamspaceUsersRole.update.mockResolvedValue(mockMember as any)

        const result = await service.updateMemberRole(prisma, 1, 2, UserRole.viewer)

        expect(prisma.teamspaceUsersRole.update).toHaveBeenCalledWith({
            where: { teamspaceId_userId: { teamspaceId: 1, userId: 2 } },
            data: { role: UserRole.viewer },
            include: { user: true },
        })
        expect(result).toEqual(mockMember)
    })
})

describe('removeMember', () => {
    it('removes a participant from the team space', async () => {
        const mockMember = { id: 1, teamspaceId: 1, userId: 2, role: UserRole.editor }

        prisma.teamspaceUsersRole.delete.mockResolvedValue(mockMember as any)

        await service.removeMember(prisma, 1, 2)

        expect(prisma.teamspaceUsersRole.delete).toHaveBeenCalledWith({
            where: { teamspaceId_userId: { teamspaceId: 1, userId: 2 } },
        })
    })
})