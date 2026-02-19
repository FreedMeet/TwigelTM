import { PrismaClient } from "../../../generated/prisma/client";

export async function getTeamspaces(prisma: PrismaClient, userId?: number) {
    // Если userId не передан, возвращаем все (для админов), иначе фильтруем
    const where = userId ? { users: { some: { id: userId } } } : {};

    return prisma.teamspace.findMany({
        where,
        include: {
            projects: {
                select: {
                    id: true,
                },
            },
            users: true,
            userRoles: true,
            docs: false,
            meetings: false,
        },
    });
}

export async function getTeamspaceById(prisma: PrismaClient, teamspaceId: number) {
    return prisma.teamspace.findFirst({
        where: {
            id: teamspaceId,
        },
        include: {
            users: true,
            userRoles: true,
            // ... другие includes, если нужно
        },
    });
}