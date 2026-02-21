import {Prisma, PrismaClient} from '../../../generated/prisma/client'
import {CreateTaskDto, UpdateTaskDto} from "./task.routes";

const taskInclude = {
    assignees: {select: {id: true, username: true, avatar: true}},
    tags: {include: {tag: true}},
    parentTask: {select: {id: true, name: true, status: true}},
    project: {
        select: {
            members: {select: {user: true}},
        }
    },
    subtasks: {
        include: {
            assignees: {select: {id: true, username: true}},
            tags: {include: {tag: true}},
            subtasks: true,
        }
    },
    dependencies: {
        include: {
            from: {select: {id: true, name: true, status: true}}
        }
    },
    dependents: {
        include: {
            to: {select: {id: true, name: true, status: true}}
        }
    },
    _count: {
        select: {comments: true, attachments: true}
    }
} satisfies Prisma.TaskInclude

export function getTasks(prisma: PrismaClient, projectId: number) {
    return prisma.task.findMany({
        where: {projectId},
        include: taskInclude

    })
}

export function getTaskById(prisma: PrismaClient, id: number) {
    return prisma.task.findFirst({
        where: {id},
        include: taskInclude
    })
}

export async function createTask(prisma: PrismaClient, data: CreateTaskDto, userId: number, projectId: number) {
    return prisma.task.create({
        data: {
            projectId,
            authorId: userId,
            name: data.name,
            description: data.description ?? null,
            status: data.status,
            priority: data.priority,
            summary: data.summary ?? null,

            estimatedTime: data.estimatedTime ?? null,
            actualTime: data.actualTime ?? null,

            dueDate: data.dueDate ? new Date(data.dueDate) : null,
            completedAt: data.completedAt ? new Date(data.completedAt) : null,

            parentTaskId: data.parentTaskId ?? null,

            ...(data.assigneeIds?.length && {
                assignees: {connect: data.assigneeIds.map(id => ({id}))}
            }),
        },
        include: taskInclude,
    })
}

export async function updateTask(prisma: PrismaClient, id: number, data: UpdateTaskDto) {
    return prisma.task.update({
        where: {id},
        data: {
            ...(data.name !== undefined && {name: data.name}),
            ...(data.description !== undefined && {description: data.description}),
            ...(data.status !== undefined && {status: data.status}),
            ...(data.priority !== undefined && {priority: data.priority}),
            ...(data.summary !== undefined && {summary: data.summary}),
            ...(data.estimatedTime !== undefined && {estimatedTime: data.estimatedTime}),
            ...(data.actualTime !== undefined && {actualTime: data.actualTime}),
            ...(data.dueDate !== undefined && {dueDate: new Date(data.dueDate)}),
            ...(data.completedAt !== undefined && {completedAt: new Date(data.completedAt)}),
            ...(data.parentTaskId !== undefined && {parentTaskId: data.parentTaskId}),
            ...(data.assigneeIds !== undefined && {
                assignees: {set: data.assigneeIds.map(id => ({id}))}
            }),
        },
        include: taskInclude,
    })
}

export async function deleteTask(prisma: PrismaClient, id: number) {
    return prisma.task.delete({
        where: {id},
    })
}