import { FastifyInstance } from "fastify";
import * as controller from './invitation.controller'


export async function invitationPrivateRoutes(app: FastifyInstance) {
    app.post('/', controller.createInvitation)
    app.get('/', controller.getInvitations)
    app.delete('/:invitationId', controller.revokeInvitation)
}

export async function invitationRoutes(app: FastifyInstance) {
    app.get('/:token', controller.getInvitationByToken)
    app.post('/:token/accept', controller.acceptInvitation)
    app.post('/:token/decline', controller.declineInvitation)
}
