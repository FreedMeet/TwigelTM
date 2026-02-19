import { FastifyInstance } from 'fastify'
import * as controller from './doc.controller'

export default async function docsRoutes(app: FastifyInstance) {
    app.get('/', controller.getDocs)
    app.get('/:id', controller.getDocById)
}
