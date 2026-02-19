import { FastifyInstance } from 'fastify'
import * as controller from './meetings.controller'

export default async function meetingsRoutes(app: FastifyInstance) {
    app.get('/', controller.getMeetings)
    app.get('/:id', controller.getMeetingById)
}
