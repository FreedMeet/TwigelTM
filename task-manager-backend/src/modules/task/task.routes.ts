import {FastifyInstance} from 'fastify'
import * as controller from './task.controller'
import {z} from "zod";
import {Priority, Status} from "../../../generated/prisma/enums";
import commentRoutes from "../comments/comments.routes";
import {attachmentRoutes} from "../attachments/attachment.routes";


export const createTaskSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    status: z.enum(Status),
    priority: z.enum(Priority),
    summary: z.string().optional(),
    dueDate: z.iso.datetime().optional(),
    estimatedTime: z.number().positive().optional(),
    actualTime: z.number().positive().optional(),
    completedAt: z.iso.datetime().optional(),

    parentTaskId: z.number().int().positive().optional(),
    assigneeIds: z.array(z.number().int().positive()).optional(),
})

export const updateTaskSchema = createTaskSchema.partial()

export type CreateTaskDto = z.infer<typeof createTaskSchema>
export type UpdateTaskDto = z.infer<typeof updateTaskSchema>

export default async function taskRoutes(app: FastifyInstance) {
    app.get('/', controller.getTasksOfProject)
    app.get('/:taskId', controller.getTaskById)
    app.post('/', controller.createTask)
    app.patch('/:taskId', controller.updateTask)
    app.delete('/:taskId', controller.deleteTask)

    app.register(commentRoutes, {prefix: '/:taskId/comments'})
    app.register(attachmentRoutes('task', 'taskId'), {prefix: '/:taskId/attachments'})
}
