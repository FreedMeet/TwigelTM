import {PrismaClient} from '../../../generated/prisma/client'

export function getTasks(
    prisma: PrismaClient,
    teamspaceId: number,
    projectId: number
) {

    return prisma.task.findMany({

        where: {projectId, parentTaskId: null},
        include: {
            assignees: {select: {id: true, username: true, avatar: true}},
            tags: {include: {tag: true}},
            parentTask: {select: {id: true, name: true, status: true}},
            subtasks: {
                include: {
                    assignees: {select: {id: true, username: true}},
                    tags: {include: {tag: true}},
                    subtasks: true,
                }
            },
            dependencies: {
                include: {
                    from: {select: {id: true, name: true, status: true}}  // таски, которые блокируют эту
                }
            },
            dependents: {
                include: {
                    to: {select: {id: true, name: true, status: true}}    // таски, которые ждут эту
                }
            },
            _count: {
                select: {comments: true, attachments: true}
            }
        }

    })
}

export function getTaskById(
    prisma: PrismaClient,
    teamspaceId: number,
    projectId: number,
    taskId: number
) {

    return prisma.task.findFirst({

        where: {
            id: taskId,
            projectId,
            project: {
                teamspaceId,
            },
        },

    })
}