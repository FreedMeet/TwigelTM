import {PrismaClient} from "../../../generated/prisma/client";

export function getDocs(prisma: PrismaClient, teamspaceId: number) {
    return prisma.doc.findMany({
        where: {
            teamspaceId
        },
        include: {
            tags: {
                include: {
                    tag: true,
                }
            },
            author: true
        },
        orderBy: {createdAt: 'desc'}
    })
}

export function getDocById(prisma: PrismaClient, docId: number, teamspaceId: number) {
    return prisma.doc.findUnique({
        where: {
            id: docId,
            teamspaceId
        }
    })
}