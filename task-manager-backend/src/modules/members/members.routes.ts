import { FastifyInstance } from "fastify";
import * as controller from './members.controller'

export default async function membersRoutes(app: FastifyInstance) {
    app.get('/', controller.getMembers)
    app.get('/:userId', controller.getMemberById)
    app.post('/', controller.addMember)
    app.patch('/:userId', controller.updateMemberRole)
    app.delete('/:userId', controller.removeMember)
}
