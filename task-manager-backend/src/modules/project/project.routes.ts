import { FastifyInstance } from 'fastify'
import * as controller from './project.controller'
import taskRoutes from "../task/task.routes";
import commentRoutes from "../comments/comments.routes";
import { attachmentRoutes } from "../attachments/attachment.routes";
import { authenticate } from "../../middleware/auth.middleware";


export default async function projectRoutes(app: FastifyInstance) {
    app.get('/', controller.getProjects)
    app.get('/:projectId', controller.getProjectById)
    app.post('/', controller.createProject)
    app.patch('/:projectId', controller.updateProject)
    app.delete('/:projectId', controller.deleteProject)

    app.post('/:projectId/members', controller.addProjectMember)
    app.delete('/:projectId/members/:userId', controller.deleteProjectMember)
    app.patch('/:projectId/members/:userId', controller.updateProjectMember)

    app.register(taskRoutes, {
        prefix: '/:projectId/tasks',
    })

    app.register(commentRoutes, { prefix: '/:projectId/comments' })
    app.register(attachmentRoutes('project', 'projectId'), { prefix: '/:projectId/attachments' })
}
