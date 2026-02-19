import { FastifyRequest, FastifyReply } from 'fastify'
import * as service from './task.service'

type ProjectParams = {
    teamspaceId: string
    projectId: string
}

type TaskParams = {
    teamspaceId: string
    projectId: string
    taskId: string
}

export async function getTasksOfProject(
    req: FastifyRequest<{ Params: ProjectParams }>,
    reply: FastifyReply
) {

    const prisma = req.server.prisma

    const teamspaceId = Number(req.params.teamspaceId)
    const projectId = Number(req.params.projectId)

    if (isNaN(teamspaceId) || isNaN(projectId)) {
        return reply.status(400).send({
            error: 'Invalid teamspaceId or projectId',
        })
    }

    const tasks = await service.getTasks(
        prisma,
        teamspaceId,
        projectId
    )

    reply.send(tasks)
}

export async function getTaskById(
    req: FastifyRequest<{ Params: TaskParams }>,
    reply: FastifyReply
) {

    const prisma = req.server.prisma

    const teamspaceId = Number(req.params.teamspaceId)
    const projectId = Number(req.params.projectId)
    const taskId = Number(req.params.taskId)

    if (
        isNaN(teamspaceId) ||
        isNaN(projectId) ||
        isNaN(taskId)
    ) {
        return reply.status(400).send({
            error: 'Invalid params',
        })
    }

    const task = await service.getTaskById(
        prisma,
        teamspaceId,
        projectId,
        taskId
    )

    if (!task) {
        return reply.status(404).send({
            error: 'Task not found',
        })
    }

    reply.send(task)
}
