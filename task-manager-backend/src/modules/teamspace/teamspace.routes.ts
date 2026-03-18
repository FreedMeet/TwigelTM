import { authenticate } from "../../middleware/auth.middleware";
import { FastifyInstance } from "fastify";
import * as controller from './teamspace.controller'
import projectRoutes from "../project/project.routes";
import docsRoutes from "../doc/doc.routes";
import meetingsRoutes from "../meetings/meetings.routes";
import membersRoutes from "../members/members.routes";
import { invitationPrivateRoutes } from "../invitation/invitation.routes";
import { getTasksOfTeamspace } from "../task/task.controller";

export default async function teamspaceRoutes(app: FastifyInstance) {

    app.register(async function(protectedRoutes) {

        protectedRoutes.addHook('preHandler', authenticate)

        protectedRoutes.get('/', controller.getTeamspaces)
        protectedRoutes.get('/:teamspaceId', controller.getTeamspaceById)

        protectedRoutes.post('/', controller.createTeamspace)
        protectedRoutes.patch('/:teamspaceId', controller.updateTeamspace)
        protectedRoutes.delete('/:teamspaceId', controller.deleteTeamspace)

        protectedRoutes.register(projectRoutes, { prefix: '/:teamspaceId/projects' })
        protectedRoutes.get('/:teamspaceId/tasks', getTasksOfTeamspace)
        protectedRoutes.register(docsRoutes, { prefix: '/:teamspaceId/docs' })
        protectedRoutes.register(meetingsRoutes, { prefix: '/:teamspaceId/meetings' })
        protectedRoutes.register(membersRoutes, { prefix: '/:teamspaceId/members' })
        protectedRoutes.register(invitationPrivateRoutes, { prefix: '/:teamspaceId/invitations' })
    })
}
