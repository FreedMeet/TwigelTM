import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './meetings.service'
import { createMeetingSchema, updateMeetingSchema } from "@shared/schemas/meeting.schemas"

export async function getMeetings(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const meetings = await service.getMeetings(prisma, teamspaceId)

    reply.send(meetings)
}

export async function getMeetingById(
    req: FastifyRequest<{ Params: { teamspaceId: string, meetingId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const meetingId = parseInt(req.params.meetingId, 10)
    const teamspaceId = parseInt(req.params.teamspaceId, 10)


    if (isNaN(meetingId) || isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid ID`s' })
    }

    const meeting = await service.getMeetingById(prisma, teamspaceId, meetingId)

    if (!meeting) {
        return reply.status(404).send({ error: 'Meeting not found' })
    }

    reply.send(meeting)
}

export async function createMeeting(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId

    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const body = createMeetingSchema.parse(req.body)
    const task = await service.createMeeting(prisma, body, userId, teamspaceId)

    return reply.status(201).send(task)
}

export async function updateMeeting(
    req: FastifyRequest<{ Params: { meetingId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.meetingId, 10)

    if (isNaN(id)) {
        return reply.status(400).send({ error: 'Invalid meeting ID' })
    }

    const body = updateMeetingSchema.parse(req.body)
    const task = await service.updateMeeting(prisma, id, body)
    return reply.send(task)
}

export async function deleteMeeting(
    req: FastifyRequest<{ Params: { meetingId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.meetingId, 10)

    if (isNaN(id)) {
        return reply.status(400).send({ error: 'Invalid meeting ID' })
    }

    await service.deleteMeeting(prisma, id)
    return reply.status(204).send()
}
