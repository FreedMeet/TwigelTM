import {FastifyRequest, FastifyReply} from 'fastify'
import * as service from './meetings.service'

export async function getMeetings(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({error: 'Invalid teamspace ID'})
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


    if (isNaN(meetingId) && isNaN(teamspaceId)) {
        return reply.status(400).send({error: 'Invalid ID`s'})
    }

    const meeting = await service.getMeetingById(prisma, teamspaceId, meetingId)

    if (!meeting) {
        return reply.status(404).send({error: 'Meeting not found'})
    }

    reply.send(meeting)
}