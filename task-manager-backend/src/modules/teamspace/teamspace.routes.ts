import {authenticate} from "../../middleware/auth.middleware";
import {FastifyInstance} from "fastify";
import * as controller from './teamspace.controller'
import projectRoutes from "../project/project.routes";
import docsRoutes from "../doc/doc.routes";
import meetingsRoutes from "../meetings/meetings.routes";
import {z} from "zod";
import membersRoutes from "../members/members.routes";
import {invitationPrivateRoutes} from "../invitation/invitation.routes";

export const createTeamspaceSchema = z.object({
    name: z.string().min(1),
    isPrivate: z.boolean().default(false),
})

export const updateTeamspaceSchema = createTeamspaceSchema.partial()

export type CreateTeamspaceDto = z.infer<typeof createTeamspaceSchema>
export type UpdateTeamspaceDto = z.infer<typeof updateTeamspaceSchema>

export default async function teamspaceRoutes(app: FastifyInstance) {

    app.register(async function (protectedRoutes) {

        protectedRoutes.addHook('preHandler', authenticate)

        protectedRoutes.get('/', controller.getTeamspaces)
        protectedRoutes.get('/:teamspaceId', controller.getTeamspaceById)

        protectedRoutes.post('/', controller.createTeamspace)
        protectedRoutes.patch('/:teamspaceId', controller.updateTeamspace)
        protectedRoutes.delete('/:teamspaceId', controller.deleteTeamspace)

        protectedRoutes.register(projectRoutes, {prefix: '/:teamspaceId/projects'})
        protectedRoutes.register(docsRoutes, {prefix: '/:teamspaceId/docs'})
        protectedRoutes.register(meetingsRoutes, {prefix: '/:teamspaceId/meetings'})
        protectedRoutes.register(membersRoutes, {prefix: '/:teamspaceId/members'})
        protectedRoutes.register(invitationPrivateRoutes, {prefix: '/:teamspaceId/invitations'})
    })
}
