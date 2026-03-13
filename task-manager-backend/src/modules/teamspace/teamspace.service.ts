import { CreateTeamspaceDto, UpdateTeamspaceDto } from "@shared/schemas/teamspace.schemas";
import { Prisma, PrismaClient } from "../../../generated/prisma/client";

const teamspaceInclude = {
    users: true,
    userRoles: true,
} satisfies Prisma.TeamspaceInclude

export async function getTeamspaces(prisma: PrismaClient, userId?: number) {
    const where = userId ? { users: { some: { id: userId } } } : {};

    return prisma.teamspace.findMany({
        where,
        include: teamspaceInclude,
    });
}

export async function getTeamspaceById(prisma: PrismaClient, teamspaceId: number) {
    return prisma.teamspace.findFirst({
        where: { id: teamspaceId },
        include: teamspaceInclude,
    });
}

export async function createTeamspace(prisma: PrismaClient, data: CreateTeamspaceDto, userId: number) {
    return prisma.teamspace.create({
        data: {
            name: data.name,
            isPrivate: data.isPrivate,
            userRoles: {
                create: {
                    userId,
                    role: 'admin'
                }
            }
        },
        include: teamspaceInclude,
    });
}

export async function updateTeamspace(prisma: PrismaClient, id: number, data: UpdateTeamspaceDto) {
    return prisma.teamspace.update({
        where: { id },
        data: {
            ...(data.name !== undefined && { name: data.name }),
            ...(data.isPrivate !== undefined && { isPrivate: data.isPrivate }),
        },
        include: teamspaceInclude,
    })
}

export async function deleteTeamspace(prisma: PrismaClient, id: number) {
    return prisma.teamspace.delete({
        where: { id },
    })
}
