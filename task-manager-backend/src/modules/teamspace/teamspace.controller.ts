import { FastifyRequest, FastifyReply } from "fastify";
import * as service from "./teamspace.service";
import { createTeamspaceSchema, updateTeamspaceSchema } from "@shared/schemas/teamspace.schemas"

export async function getTeamspaces(
    req: FastifyRequest,
    reply: FastifyReply
) {
    const prisma = req.server.prisma;
    const userId = req.user!.userId

    if (userId && isNaN(userId)) {
        return reply.status(400).send({ error: "Invalid user ID" });
    }

    const teamspaces = await service.getTeamspaces(prisma, userId);

    reply.send(teamspaces);
}

export async function getTeamspaceById(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma;
    const teamspaceId = parseInt(req.params.teamspaceId, 10);

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: "Invalid teamspace ID" });
    }

    const teamspace = await service.getTeamspaceById(prisma, teamspaceId);

    if (!teamspace) {
        return reply.status(404).send({ error: "Teamspace not found" });
    }

    reply.send(teamspace);
}

export async function createTeamspace(
    req: FastifyRequest,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId

    const body = createTeamspaceSchema.parse(req.body)
    const teamspace = await service.createTeamspace(prisma, body, userId)
    return reply.status(201).send(teamspace)
}


export async function updateTeamspace(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const teamspaceId = parseInt(req.params.teamspaceId, 10)
    const body = updateTeamspaceSchema.parse(req.body)
    const teamspace = await service.updateTeamspace(prisma, teamspaceId, body)
    return reply.send(teamspace)
}


export async function deleteTeamspace(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const teamspaceId = parseInt(req.params.teamspaceId, 10)
    await service.deleteTeamspace(prisma, teamspaceId)
    return reply.status(204).send()
}
