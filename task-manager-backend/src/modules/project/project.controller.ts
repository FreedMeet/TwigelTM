import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './project.service'
import { createProjectSchema, updateProjectSchema } from "@shared/schemas/project.schemas";

export async function getProjects(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const projects = await service.getProjects(prisma, teamspaceId)

    reply.send(projects)
}

export async function getProjectById(
    req: FastifyRequest<{ Params: { projectId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const projectId = parseInt(req.params.projectId, 10)

    if (isNaN(projectId)) {
        return reply.status(400).send({ error: 'Invalid projectId' })
    }

    const project = await service.getProjectById(prisma, projectId)

    if (!project) {
        return reply.status(404).send({ error: 'Project not found' })
    }

    reply.send(project)
}

export async function createProject(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId

    const teamspaceId = parseInt(req.params.teamspaceId, 10)

    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }

    const body = createProjectSchema.parse(req.body)
    const project = await service.createProject(prisma, body, userId, teamspaceId)
    return reply.status(201).send(project)
}

export async function updateProject(
    req: FastifyRequest<{ Params: { projectId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.projectId)
    const body = updateProjectSchema.parse(req.body)
    const project = await service.updateProject(prisma, id, body)
    return reply.send(project)
}

export async function deleteProject(
    req: FastifyRequest<{ Params: { projectId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.projectId)
    await service.deleteProject(prisma, id)
    return reply.status(204).send()
}

