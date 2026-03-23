import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './project.service'
import { createProjectSchema, updateProjectSchema } from "@shared/schemas/project.schemas";
import { addProjectMemberSchema, updateProjectMemberSchema } from "@shared/schemas/projectMember.schemas"
import { MembershipStatus } from '@shared/types/enums';


export async function getProjects(
    req: FastifyRequest<{ Params: { teamspaceId: string }, Querystring: { memberOnly?: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId
    const teamspaceId = parseInt(req.params.teamspaceId, 10)
    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspace ID' })
    }
    const memberOnly = req.query.memberOnly === 'true'
    const projects = await service.getProjects(prisma, teamspaceId, memberOnly ? userId : undefined)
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

export async function addProjectMember(
    req: FastifyRequest<{ Params: { projectId: string }; Body: { userId: number; status?: MembershipStatus } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const projectId = parseInt(req.params.projectId, 10)
    if (isNaN(projectId)) {
        return reply.status(400).send({ error: 'Invalid projectId' })
    }

    const body = addProjectMemberSchema.parse(req.body)
    const member = await service.addProjectMember(prisma, projectId, body)
    return reply.status(201).send(member)
}

export async function deleteProjectMember(
    req: FastifyRequest<{ Params: { projectId: string; userId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const projectId = parseInt(req.params.projectId, 10)
    const userId = parseInt(req.params.userId, 10)

    if (isNaN(projectId) || isNaN(userId)) {
        return reply.status(400).send({ error: 'Invalid projectId or userId' })
    }

    await service.deleteProjectMember(prisma, projectId, userId)
    return reply.status(204).send()
}

export async function updateProjectMember(
    req: FastifyRequest<{ Params: { projectId: string; userId: string }; Body: { status: MembershipStatus } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const projectId = parseInt(req.params.projectId, 10)
    const userId = parseInt(req.params.userId, 10)

    if (isNaN(projectId) || isNaN(userId)) {
        return reply.status(400).send({ error: 'Invalid projectId or userId' })
    }

    const body = updateProjectMemberSchema.parse(req.body)
    const member = await service.updateProjectMember(prisma, projectId, userId, body)
    return reply.status(200).send(member)
}
