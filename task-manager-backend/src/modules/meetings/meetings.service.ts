import {PrismaClient} from "../../../generated/prisma/client";

export function getMeetings(prisma: PrismaClient, teamspaceId: number) {
    return prisma.meeting.findMany({
        where: {
            teamspaceId
        },
        include: {
            participants: true,
        },
        orderBy: {createdAt: 'desc'}
    })
}

export function getMeetingById(prisma: PrismaClient, teamspaceId: number, meetingId: number) {
    return prisma.meeting.findUnique({
        where: {
            id: meetingId,
            teamspaceId
        }
    })
}