import { PrismaClient } from "../../../generated/prisma/client";
import { CreateMeetingDto, UpdateMeetingDto } from "@shared/schemas/meeting.schemas";

export function getMeetings(prisma: PrismaClient, teamspaceId: number) {
    return prisma.meeting.findMany({
        where: { teamspaceId },
        include: { participants: true, }
    })
}

export function getMeetingById(prisma: PrismaClient, teamspaceId: number, meetingId: number) {
    return prisma.meeting.findUnique({
        where: { id: meetingId, teamspaceId },
        include: { participants: true }
    })
}

export async function createMeeting(prisma: PrismaClient, data: CreateMeetingDto, organizerId: number, teamspaceId: number) {
    return prisma.meeting.create({
        data: {
            title: data.title,
            teamspaceId,
            organizerId,
            description: data.description ?? null,
            startTime: new Date(data.startTime),
            type: data.type,
            status: data.status,
            location: data.location ?? null,
            meetingUrl: data.meetingUrl ?? null,
            agenda: data.agenda ?? [],
            notes: data.notes ?? null,
            isRecurring: data.isRecurring ?? false,
            recurringPattern: data.recurringPattern ?? null,
            reminderMinutes: data.reminderMinutes ?? null,
            category: data.category ?? null,
            participants: {
                connect: [
                    { id: organizerId },
                    ...(data.participantIds?.map((id: number) => ({ id })) ?? [])
                ]
            }
        },
        include: {
            participants: true,
        }
    })
}


export async function updateMeeting(prisma: PrismaClient, id: number, data: UpdateMeetingDto) {
    return prisma.meeting.update({
        where: { id },
        data: {
            ...(data.title !== undefined && { title: data.title }),
            ...(data.description !== undefined && { description: data.description }),
            ...(data.startTime !== undefined && { startTime: new Date(data.startTime) }),
            ...(data.type !== undefined && { type: data.type }),
            ...(data.status !== undefined && { status: data.status }),
            ...(data.location !== undefined && { location: data.location }),
            ...(data.meetingUrl !== undefined && { meetingUrl: data.meetingUrl }),
            ...(data.agenda !== undefined && { agenda: data.agenda }),
            ...(data.notes !== undefined && { notes: data.notes }),
            ...(data.isRecurring !== undefined && { isRecurring: data.isRecurring }),
            ...(data.recurringPattern !== undefined && { recurringPattern: data.recurringPattern }),
            ...(data.reminderMinutes !== undefined && { reminderMinutes: data.reminderMinutes }),
            ...(data.category !== undefined && { category: data.category }),
            ...(data.participantIds?.length && {
                participants: { set: data.participantIds.map(id => ({ id })) }
            }),
        },
        include: {
            participants: true,
        }
    })
}


export async function deleteMeeting(prisma: PrismaClient, id: number) {
    return prisma.meeting.delete({
        where: { id },
    })
}
