import { PrismaClient } from "../../../generated/prisma/client";
import { randomUUID } from "crypto";
import { CreateInvitationDto } from "@shared/schemas/invitation.schemas";
import { InvitationStatus } from "@shared/types/enums"

export async function createInvitation(
    prisma: PrismaClient,
    teamspaceId: number,
    invitedById: number,
    dto: CreateInvitationDto
) {
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)

    if ('userId' in dto) {
        const user = await prisma.user.findUnique({ where: { id: dto.userId } })
        if (!user) throw new Error('User not found')

        const existing = await prisma.teamspaceUsersRole.findUnique({
            where: { teamspaceId_userId: { teamspaceId, userId: dto.userId } }
        })
        if (existing) throw new Error('User is already a member of this teamspace')

        return prisma.invitation.create({
            data: {
                role: dto.role,
                token: randomUUID(),
                expiresAt,
                teamspaceId,
                invitedById,
                invitedUserId: dto.userId,
                email: user.email,
            },
            include: { invitedUser: true, invitedBy: true },
        })
    }

    const existingUser = await prisma.user.findUnique({ where: { email: dto.email } })

    if (existingUser) {
        const existingMember = await prisma.teamspaceUsersRole.findUnique({
            where: { teamspaceId_userId: { teamspaceId, userId: existingUser.id } }
        })
        if (existingMember) throw new Error('User is already a member of this teamspace')
    }

    const existingInvitation = await prisma.invitation.findFirst({
        where: { email: dto.email, teamspaceId, status: InvitationStatus.pending }
    })
    if (existingInvitation) throw new Error('Invitation already sent to this email')

    return prisma.invitation.create({
        data: {
            email: dto.email,
            role: dto.role,
            token: randomUUID(),
            expiresAt,
            teamspaceId,
            invitedById,
            invitedUserId: existingUser?.id ?? null,
        },
        include: { invitedUser: true, invitedBy: true },
    })
}

export async function getInvitations(prisma: PrismaClient, teamspaceId: number) {
    return prisma.invitation.findMany({
        where: { teamspaceId },
        include: { invitedBy: true, invitedUser: true },
        orderBy: { createdAt: 'desc' },
    })
}

export async function revokeInvitation(prisma: PrismaClient, teamspaceId: number, invitationId: number) {
    const invitation = await prisma.invitation.findFirst({
        where: { id: invitationId, teamspaceId },
    })

    if (!invitation) throw new Error('Invitation not found')
    if (invitation.status !== InvitationStatus.pending) throw new Error('Invitation is no longer pending')

    return prisma.invitation.update({
        where: { id: invitationId },
        data: { status: InvitationStatus.expired },
    })
}

export async function getInvitationByToken(prisma: PrismaClient, token: string) {
    const invitation = await prisma.invitation.findUnique({
        where: { token },
        include: { teamspace: true, invitedBy: true },
    })

    if (!invitation) throw new Error('Invitation not found')
    if (invitation.status !== InvitationStatus.pending) throw new Error('Invitation is no longer valid')

    if (invitation.expiresAt < new Date()) {
        await prisma.invitation.update({ where: { token }, data: { status: InvitationStatus.expired } })
        throw new Error('Invitation has expired')
    }

    return invitation
}

export async function acceptInvitation(prisma: PrismaClient, token: string, userId: number) {
    const invitation = await getInvitationByToken(prisma, token)

    return prisma.$transaction(async (tx) => {
        await tx.invitation.update({
            where: { token },
            data: { status: InvitationStatus.accepted, invitedUserId: userId },
        })

        return tx.teamspaceUsersRole.upsert({
            where: { teamspaceId_userId: { teamspaceId: invitation.teamspaceId, userId } },
            create: { teamspaceId: invitation.teamspaceId, userId, role: invitation.role },
            update: { role: invitation.role },
        })
    })
}

export async function declineInvitation(prisma: PrismaClient, token: string, userId: number) {
    await getInvitationByToken(prisma, token)

    return prisma.invitation.update({
        where: { token },
        data: { status: InvitationStatus.declined, invitedUserId: userId },
    })
}
