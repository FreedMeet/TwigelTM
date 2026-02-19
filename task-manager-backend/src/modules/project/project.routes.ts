import { FastifyInstance } from 'fastify'
import * as controller from './project.controller'
import taskRoutes from "../task/task.routes";

export default async function projectRoutes(app: FastifyInstance) {
    app.get('/', controller.getProjects)
    app.get('/:id', controller.getProjectById)

    app.register(taskRoutes, {
        prefix: '/:projectId/tasks',
    })
}
