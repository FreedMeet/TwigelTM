import { FastifyInstance } from 'fastify'
import * as controller from './comments.controller'


export default async function commentRoutes(app: FastifyInstance) {
    app.get('/', controller.getComments)
    app.post('/', controller.createComment)
    app.patch('/:commentId', controller.updateComment)
    app.delete('/:commentId', controller.deleteComment)
}
