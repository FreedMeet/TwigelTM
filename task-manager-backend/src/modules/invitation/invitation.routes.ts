import {FastifyInstance} from "fastify";
import * as controller from './invitation.controller'
import {UserRole} from "../../../generated/prisma/enums";
import {z} from "zod";

export const createInvitationSchema = z.union([
    z.object({userId: z.number().int().positive(), role: z.enum(UserRole)}),
    z.object({email: z.email(), role: z.enum(UserRole)}),
])

export type CreateInvitationDto = z.infer<typeof createInvitationSchema>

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