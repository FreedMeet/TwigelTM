import { FastifyInstance } from "fastify";
import * as controller from './invitation.controller'
import {authenticate} from "../../middleware/auth.middleware";


export async function invitationPrivateRoutes(app: FastifyInstance) {
    app.post('/', controller.createInvitation)
    app.get('/', controller.getInvitations)
    app.delete('/:invitationId', controller.revokeInvitation)
}

export async function invitationRoutes(app: FastifyInstance) {
    app.get('/:token', controller.getInvitationByToken)

    app.register(async (protectedRoutes) => {
        protectedRoutes.addHook('preHandler', authenticate)

        protectedRoutes.post('/:token/accept', controller.acceptInvitation)
        protectedRoutes.post('/:token/decline', controller.declineInvitation)
    })
}
