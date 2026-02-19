import {FastifyRequest, FastifyReply} from "fastify";
import * as service from "./teamspace.service";

export async function getTeamspaces(
    req: FastifyRequest,
    reply: FastifyReply
) {
    const prisma = req.server.prisma;
    const userId = req.user!.userId

    if (userId && isNaN(userId)) {
        return reply.status(400).send({error: "Invalid user ID"});
    }

    const teamspaces = await service.getTeamspaces(prisma, userId);

    reply.send(teamspaces);
}

export async function getTeamspaceById(
    req: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma;
    const teamspaceId = parseInt(req.params.id, 10);

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({error: "Invalid teamspace ID"});
    }

    const teamspace = await service.getTeamspaceById(prisma, teamspaceId);

    if (!teamspace) {
        return reply.status(404).send({error: "Teamspace not found"});
    }

    reply.send(teamspace);
}