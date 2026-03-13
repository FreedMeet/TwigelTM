import { FastifyInstance } from 'fastify'
import * as controller from './task.controller'
import commentRoutes from "../comments/comments.routes";
import { attachmentRoutes } from "../attachments/attachment.routes";


export default async function taskRoutes(app: FastifyInstance) {
    app.get('/', controller.getTasksOfProject)
    app.get('/:taskId', controller.getTaskById)
    app.post('/', controller.createTask)
    app.patch('/:taskId', controller.updateTask)
    app.delete('/:taskId', controller.deleteTask)

    app.register(commentRoutes, { prefix: '/:taskId/comments' })
    app.register(attachmentRoutes('task', 'taskId'), { prefix: '/:taskId/attachments' })
}
