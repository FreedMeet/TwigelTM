import { FastifyReply, FastifyRequest } from "fastify";
import * as service from "./invitation.service";
import { createInvitationSchema } from "@shared/schemas/invitation.schemas";

export async function createInvitation(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const dto = createInvitationSchema.parse(req.body)
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    const invitation = await service.createInvitation(req.server.prisma, teamspaceId, req.user.userId, dto)
    return reply.status(201).send(invitation)
}

export async function getInvitations(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    const invitations = await service.getInvitations(req.server.prisma, teamspaceId)
    return reply.send(invitations)
}

export async function revokeInvitation(
    req: FastifyRequest<{ Params: { teamspaceId: string; invitationId: string } }>,
    reply: FastifyReply
) {
    const teamspaceId = parseInt(req.params.teamspaceId, 10)
    const invitationId = parseInt(req.params.invitationId, 10)

    await service.revokeInvitation(req.server.prisma, teamspaceId, invitationId)
    return reply.status(204).send()
}

export async function getInvitationByToken(
    req: FastifyRequest<{ Params: { token: string } }>,
    reply: FastifyReply
) {
    const invitation = await service.getInvitationByToken(req.server.prisma, req.params.token)
    return reply.send(invitation)
}

export async function acceptInvitation(
    req: FastifyRequest<{ Params: { token: string } }>,
    reply: FastifyReply
) {
    if (!req.user) return reply.status(401).send({ error: 'You must be logged in to accept an invitation' })

    await service.acceptInvitation(req.server.prisma, req.params.token, req.user.userId)
    return reply.send({ success: true })
}

export async function declineInvitation(
    req: FastifyRequest<{ Params: { token: string } }>,
    reply: FastifyReply
) {
    if (!req.user) return reply.status(401).send({ error: 'You must be logged in to decline an invitation' })

    await service.declineInvitation(req.server.prisma, req.params.token, req.user.userId)
    return reply.send({ success: true })
}
