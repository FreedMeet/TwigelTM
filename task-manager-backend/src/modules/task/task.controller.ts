import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './task.service'
import { createTaskSchema, updateTaskSchema } from "@shared/schemas/task.schemas"


export async function getTasksOfProject(
    req: FastifyRequest<{ Params: { projectId: string } }>,
    reply: FastifyReply
) {

    const prisma = req.server.prisma
    const projectId = Number(req.params.projectId)

    if (isNaN(projectId)) {
        return reply.status(400).send({
            error: 'Invalid teamspaceId or projectId',
        })
    }

    const tasks = await service.getTasks(prisma, projectId)

    reply.send(tasks)
}

export async function getTasksOfTeamspace(
    req: FastifyRequest<{ Params: { teamspaceId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const teamspaceId = Number(req.params.teamspaceId)
    if (isNaN(teamspaceId)) {
        return reply.status(400).send({ error: 'Invalid teamspaceId' })
    }
    const tasks = await service.getTasksByTeamspace(prisma, teamspaceId)
    reply.send(tasks)
}

export async function getTaskById(
    req: FastifyRequest<{ Params: { taskId: string } }>,
    reply: FastifyReply
) {

    const prisma = req.server.prisma

    const taskId = Number(req.params.taskId)

    if (isNaN(taskId)) {
        return reply.status(400).send({
            error: 'Invalid params',
        })
    }

    const task = await service.getTaskById(prisma, taskId)

    if (!task) {
        return reply.status(404).send({
            error: 'Task not found',
        })
    }

    reply.send(task)
}

export async function createTask(
    req: FastifyRequest<{ Params: { projectId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma
    const userId = req.user!.userId

    const projectId = parseInt(req.params.projectId, 10)

    if (isNaN(projectId)) {
        return reply.status(400).send({ error: 'Invalid project ID' })
    }

    const body = createTaskSchema.parse(req.body)
    const task = await service.createTask(prisma, body, userId, projectId)

    return reply.status(201).send(task)
}

export async function updateTask(
    req: FastifyRequest<{ Params: { taskId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.taskId, 10)

    if (isNaN(id)) {
        return reply.status(400).send({ error: 'Invalid task ID' })
    }

    const body = updateTaskSchema.parse(req.body)
    const task = await service.updateTask(prisma, id, body)
    return reply.send(task)
}

export async function deleteTask(
    req: FastifyRequest<{ Params: { taskId: string } }>,
    reply: FastifyReply
) {
    const prisma = req.server.prisma

    const id = parseInt(req.params.taskId, 10)

    if (isNaN(id)) {
        return reply.status(400).send({ error: 'Invalid task ID' })
    }

    await service.deleteTask(prisma, id)
    return reply.status(204).send()
}
