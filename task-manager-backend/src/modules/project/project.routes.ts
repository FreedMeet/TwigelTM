import {FastifyInstance} from 'fastify'
import * as controller from './project.controller'
import taskRoutes from "../task/task.routes";
import {z} from "zod";
import {Priority, Status} from "../../../generated/prisma/enums";
import commentRoutes from "../comments/comments.routes";
import {attachmentRoutes} from "../attachments/attachment.routes";

export const createProjectSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    status: z.enum(Status),
    priority: z.enum(Priority),
    startDate: z.iso.datetime().optional(),
    endDate: z.iso.datetime().optional(),
    budget: z.number().positive().optional(),
    progress: z.number().min(0).max(100).optional(),
    category: z.string().optional(),
    teamspaceId: z.number().int(),
})

export const updateProjectSchema = createProjectSchema.partial().omit({teamspaceId: true})

export type CreateProjectDto = z.infer<typeof createProjectSchema>
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>

export default async function projectRoutes(app: FastifyInstance) {
    app.get('/', controller.getProjects)
    app.get('/:projectId', controller.getProjectById)
    app.post('/', controller.createProject)
    app.patch('/:projectId', controller.updateProject)
    app.delete('/:projectId', controller.deleteProject)

    app.register(taskRoutes, {
        prefix: '/:projectId/tasks',
    })

    app.register(commentRoutes, { prefix: '/:projectId/comments' })
    app.register(attachmentRoutes('project', 'projectId'), { prefix: '/:projectId/attachments' })
}
