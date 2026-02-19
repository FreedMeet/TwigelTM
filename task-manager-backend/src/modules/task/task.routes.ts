import { FastifyInstance } from 'fastify'
import * as controller from './task.controller'

export default async function taskRoutes(app: FastifyInstance) {
    app.get('/', controller.getTasksOfProject)
    app.get('/:taskId', controller.getTaskById)
}
