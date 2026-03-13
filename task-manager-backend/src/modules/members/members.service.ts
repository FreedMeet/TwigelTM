import { PrismaClient } from "../../../generated/prisma/client";
import { UserRole } from "@shared/types/enums";

export async function getMembers(prisma: PrismaClient, teamspaceId: number) {
    return prisma.teamspaceUsersRole.findMany({
        where: { teamspaceId },
        include: { user: true },
    })
}

export async function getMemberById(
    prisma: PrismaClient,
    teamspaceId: number,
    userId: number
) {
    return prisma.teamspaceUsersRole.findUnique({
        where: {
            teamspaceId_userId: {
                teamspaceId: teamspaceId,
                userId: userId,
            },
        },
        include: {
            user: true,
        },
    })
}

export async function addMember(prisma: PrismaClient, teamspaceId: number, userId: number, role: UserRole) {
    return prisma.teamspaceUsersRole.create({
        data: {
            teamspaceId,
            userId,
            role,
        },
        include: { user: true },
    })
}

export async function updateMemberRole(prisma: PrismaClient, teamspaceId: number, userId: number, role: UserRole) {
    return prisma.teamspaceUsersRole.update({
        where: {
            teamspaceId_userId: { teamspaceId, userId },
        },
        data: { role },
        include: { user: true },
    })
}

export async function removeMember(prisma: PrismaClient, teamspaceId: number, userId: number) {
    return prisma.teamspaceUsersRole.delete({
        where: {
            teamspaceId_userId: { teamspaceId, userId },
        },
    })
}
