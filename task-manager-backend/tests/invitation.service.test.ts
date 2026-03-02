import {describe, it, expect, beforeEach} from 'vitest'
import {mockDeep, DeepMockProxy} from 'vitest-mock-extended'
import {InvitationStatus, PrismaClient, UserRole} from "../generated/prisma/client"
import * as service from '../src/modules/invitation/invitation.service'

let prisma: DeepMockProxy<PrismaClient>

beforeEach(() => {
    prisma = mockDeep<PrismaClient>()
})

describe('createInvitation', () => {
    it('creates an invite by userId', async () => {
        const mockUser = {id: 2, email: 'user@test.com'}
        const mockInvitation = {id: 1, teamspaceId: 1, invitedUserId: 2, role: UserRole.editor}

        prisma.user.findUnique.mockResolvedValue(mockUser as any)
        prisma.teamspaceUsersRole.findUnique.mockResolvedValue(null)
        prisma.invitation.create.mockResolvedValue(mockInvitation as any)

        const result = await service.createInvitation(prisma, 1, 1, {userId: 2, role: UserRole.editor})

        expect(prisma.user.findUnique).toHaveBeenCalledWith({where: {id: 2}})
        expect(prisma.invitation.create).toHaveBeenCalled()
        expect(result).toEqual(mockInvitation)
    })

    it('throws an error if the user by userId is not found', async () => {
        prisma.user.findUnique.mockResolvedValue(null)

        await expect(
            service.createInvitation(prisma, 1, 1, {userId: 99, role: UserRole.editor})
        ).rejects.toThrow('User not found')
    })

    it('throws an error if the user is already a member (by userId)', async () => {
        prisma.user.findUnique.mockResolvedValue({id: 2, email: 'user@test.com'} as any)
        prisma.teamspaceUsersRole.findUnique.mockResolvedValue({id: 1} as any)

        await expect(
            service.createInvitation(prisma, 1, 1, {userId: 2, role: UserRole.editor})
        ).rejects.toThrow('User is already a member of this teamspace')
    })

    it('creates an invitation by email — user is not registered', async () => {
        const mockInvitation = {id: 1, teamspaceId: 1, email: 'new@test.com', role: UserRole.viewer}

        prisma.user.findUnique.mockResolvedValue(null)
        prisma.invitation.findFirst.mockResolvedValue(null)
        prisma.invitation.create.mockResolvedValue(mockInvitation as any)

        const result = await service.createInvitation(prisma, 1, 1, {email: 'new@test.com', role: UserRole.viewer})

        expect(prisma.invitation.create).toHaveBeenCalled()
        expect(result).toEqual(mockInvitation)
    })

    it('creates an invitation by email — the user is already registered', async () => {
        const mockUser = {id: 3, email: 'existing@test.com'}
        const mockInvitation = {id: 1, teamspaceId: 1, invitedUserId: 3, email: 'existing@test.com'}

        prisma.user.findUnique.mockResolvedValue(mockUser as any)
        prisma.teamspaceUsersRole.findUnique.mockResolvedValue(null)
        prisma.invitation.findFirst.mockResolvedValue(null)
        prisma.invitation.create.mockResolvedValue(mockInvitation as any)

        const result = await service.createInvitation(prisma, 1, 1, {email: 'existing@test.com', role: UserRole.viewer})

        expect(prisma.invitation.create).toHaveBeenCalled()
        expect(result).toEqual(mockInvitation)
    })

    it('throws an error if there is already an active invite for this email', async () => {
        prisma.user.findUnique.mockResolvedValue(null)
        prisma.invitation.findFirst.mockResolvedValue({id: 1, status: InvitationStatus.pending} as any)

        await expect(
            service.createInvitation(prisma, 1, 1, {email: 'new@test.com', role: UserRole.viewer})
        ).rejects.toThrow('Invitation already sent to this email')
    })
})

describe('getInvitationByToken', () => {
    it('returns an invite by token', async () => {
        const mockInvitation = {
            id: 1,
            token: 'abc',
            status: InvitationStatus.pending,
            expiresAt: new Date(Date.now() + 10000),
        }

        prisma.invitation.findUnique.mockResolvedValue(mockInvitation as any)

        const result = await service.getInvitationByToken(prisma, 'abc')
        expect(result).toEqual(mockInvitation)
    })

    it('throws an error if the invite is not found', async () => {
        prisma.invitation.findUnique.mockResolvedValue(null)

        await expect(service.getInvitationByToken(prisma, 'invalid')).rejects.toThrow('Invitation not found')
    })

    it('throws an error if the invite is no longer pending', async () => {
        prisma.invitation.findUnique.mockResolvedValue({
            id: 1,
            token: 'abc',
            status: InvitationStatus.accepted,
            expiresAt: new Date(Date.now() + 10000),
        } as any)

        await expect(service.getInvitationByToken(prisma, 'abc')).rejects.toThrow('Invitation is no longer valid')
    })

    it('throws an error and marks as expired if expiresAt has passed', async () => {
        prisma.invitation.findUnique.mockResolvedValue({
            id: 1,
            token: 'abc',
            status: InvitationStatus.pending,
            expiresAt: new Date(Date.now() - 10000),
        } as any)

        prisma.invitation.update.mockResolvedValue({} as any)

        await expect(service.getInvitationByToken(prisma, 'abc')).rejects.toThrow('Invitation has expired')

        expect(prisma.invitation.update).toHaveBeenCalledWith({
            where: {token: 'abc'},
            data: {status: InvitationStatus.expired},
        })
    })
})

describe('revokeInvitation', () => {
    it('revokes invitation', async () => {
        prisma.invitation.findFirst.mockResolvedValue({
            id: 1,
            status: InvitationStatus.pending,
        } as any)

        prisma.invitation.update.mockResolvedValue({} as any)

        await service.revokeInvitation(prisma, 1, 1)

        expect(prisma.invitation.update).toHaveBeenCalledWith({
            where: {id: 1},
            data: {status: InvitationStatus.expired},
        })
    })

    it('throws an error if the invite is not found', async () => {
        prisma.invitation.findFirst.mockResolvedValue(null)

        await expect(service.revokeInvitation(prisma, 1, 99)).rejects.toThrow('Invitation not found')
    })

    it('throws an error if the invite is no longer pending', async () => {
        prisma.invitation.findFirst.mockResolvedValue({
            id: 1,
            status: InvitationStatus.accepted,
        } as any)

        await expect(service.revokeInvitation(prisma, 1, 1)).rejects.toThrow('Invitation is no longer pending')
    })
})

describe('acceptInvitation', () => {
    it('accepts the invite and adds the user to the team space', async () => {
        const mockInvitation = {
            id: 1,
            token: 'abc',
            status: InvitationStatus.pending,
            expiresAt: new Date(Date.now() + 10000),
            teamspaceId: 1,
            role: UserRole.editor,
        }

        prisma.invitation.findUnique.mockResolvedValue(mockInvitation as any)

        prisma.$transaction.mockImplementation(async (fn: any) => fn(prisma))
        prisma.invitation.update.mockResolvedValue({} as any)
        prisma.teamspaceUsersRole.upsert.mockResolvedValue({} as any)

        await service.acceptInvitation(prisma, 'abc', 2)

        expect(prisma.invitation.update).toHaveBeenCalledWith({
            where: {token: 'abc'},
            data: {status: InvitationStatus.accepted, invitedUserId: 2},
        })

        expect(prisma.teamspaceUsersRole.upsert).toHaveBeenCalledWith({
            where: {teamspaceId_userId: {teamspaceId: 1, userId: 2}},
            create: {teamspaceId: 1, userId: 2, role: UserRole.editor},
            update: {role: UserRole.editor},
        })
    })
})

describe('declineInvitation', () => {
    it('declines the invitation', async () => {
        prisma.invitation.findUnique.mockResolvedValue({
            id: 1,
            token: 'abc',
            status: InvitationStatus.pending,
            expiresAt: new Date(Date.now() + 10000),
        } as any)

        prisma.invitation.update.mockResolvedValue({} as any)

        await service.declineInvitation(prisma, 'abc', 2)

        expect(prisma.invitation.update).toHaveBeenCalledWith({
            where: {token: 'abc'},
            data: {status: InvitationStatus.declined, invitedUserId: 2},
        })
    })
})