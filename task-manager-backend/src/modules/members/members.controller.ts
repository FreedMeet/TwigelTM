import { FastifyReply, FastifyRequest } from "fastify";
import * as service from "./members.service";
import { UserRole } from "../../../generated/prisma/enums";

export async function getMembers(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const members = await service.getMembers(prisma, teamspaceId)
    return reply.send(members)
}

export async function getMemberById(
    req: FastifyRequest<{ Params: { teamspaceId: string }; Body: { userId: number } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const member = await service.getMemberById(prisma, teamspaceId, req.body.userId)
    return reply.send(member)
}

export async function addMember(
    req: FastifyRequest<{ Params: { teamspaceId: string }; Body: { userId: number; role: UserRole } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const member = await service.addMember(prisma, teamspaceId, req.body.userId, req.body.role)
    return reply.status(201).send(member)
}

export async function updateMemberRole(
    req: FastifyRequest<{ Params: { teamspaceId: string; userId: string }; Body: { role: UserRole } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)
    const userId = parseInt(req.params.userId, 10)

    if (isNaN(teamspaceId) || isNaN(userId)) {
        return reply.status(400).send({ error: 'Invalid ID' })
    }

    const updated = await service.updateMemberRole(prisma, teamspaceId, userId, req.body.role)
    return reply.send(updated)
}

export async function removeMember(
    req: FastifyRequest<{ Params: { teamspaceId: string; userId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)
    const userId = parseInt(req.params.userId, 10)

    if (isNaN(teamspaceId) || isNaN(userId)) {
        return reply.status(400).send({ error: 'Invalid ID' })
    }

    await service.removeMember(prisma, teamspaceId, userId)
    return reply.status(204).send()
}
