import { FastifyInstance } from 'fastify'
import * as controller from './meetings.controller'
import commentRoutes from "../comments/comments.routes";
import { attachmentRoutes } from "../attachments/attachment.routes";


export default async function meetingsRoutes(app: FastifyInstance) {
    app.get('/', controller.getMeetings)
    app.get('/:meetingId', controller.getMeetingById)
    app.post('/', controller.createMeeting)
    app.patch('/:meetingId', controller.updateMeeting)
    app.delete('/:meetingId', controller.deleteMeeting)

    app.register(commentRoutes, { prefix: '/:meetingId/comments' })
    app.register(attachmentRoutes('meeting', 'meetingId'), { prefix: '/:meetingId/attachments' })
}
