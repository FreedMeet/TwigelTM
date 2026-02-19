import {FastifyRequest, FastifyReply} from 'fastify'
import * as service from './project.service'

export async function getProjects(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({error: 'Invalid teamspace ID'})
    }

    const projects = await service.getProjects(prisma, teamspaceId)

    reply.send(projects)
}

export async function getProjectById(
    req: FastifyRequest<{ Params: { teamspaceId: string, projectId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const teamspaceId = parseInt(req.params.teamspaceId, 10)
    const projectId = parseInt(req.params.projectId, 10)

    if (isNaN(projectId) && isNaN(teamspaceId)) {
        return reply.status(400).send({error: 'Invalid ID`s'})
    }

    const project = await service.getProjectById(prisma, projectId, teamspaceId)

    if (!project) {
        return reply.status(404).send({error: 'Project not found'})
    }

    reply.send(project)
}

