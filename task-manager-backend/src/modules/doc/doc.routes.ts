import { FastifyInstance } from 'fastify'
import * as controller from './doc.controller'
import commentRoutes from "../comments/comments.routes";
import { attachmentRoutes } from "../attachments/attachment.routes";


export default async function docsRoutes(app: FastifyInstance) {
    app.get('/', controller.getDocs)
    app.get('/:docId', controller.getDocById)
    app.post('/', controller.createDoc)
    app.patch('/:docId', controller.updateDoc)
    app.delete('/:docId', controller.deleteDoc)

    app.register(commentRoutes, { prefix: '/:docId/comments' })
    app.register(attachmentRoutes('doc', 'docId'), { prefix: '/:docId/attachments' })
}
