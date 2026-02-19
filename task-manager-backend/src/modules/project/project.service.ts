import {PrismaClient} from "../../../generated/prisma/client";

export function getProjects(prisma: PrismaClient, teamspaceId: number) {

    return prisma.project.findMany({
        where: {
            teamspaceId
        },
        include: {
            tags: {
                include: {
                    tag: true
                }
            },
            tasks: true,
            members: {
                include: {
                    user: true
                },
                where: {
                    status: 'active'
                }
            }
        },
        orderBy: {createdAt: 'desc'}
    })
}

export function getProjectById(prisma: PrismaClient, teamspaceId: number, projectId: number) {
    return prisma.project.findUnique({
        where: {
            teamspaceId: teamspaceId,
            id: projectId
        }
    })
}