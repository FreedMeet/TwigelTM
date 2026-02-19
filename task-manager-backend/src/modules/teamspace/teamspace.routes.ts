import {authenticate} from "../../middleware/auth.middleware";
import {FastifyInstance} from "fastify";
import * as controller from './teamspace.controller'
import projectRoutes from "../project/project.routes";
import docsRoutes from "../doc/doc.routes";
import meetingsRoutes from "../meetings/meetings.routes";

export default async function teamspaceRoutes(app: FastifyInstance) {

    app.register(async function (protectedRoutes) {

        protectedRoutes.addHook('preHandler', authenticate)

        protectedRoutes.get('/', controller.getTeamspaces)
        protectedRoutes.get('/:teamspaceId', controller.getTeamspaceById)

        protectedRoutes.register(projectRoutes, {
            prefix: '/:teamspaceId/projects',
        })

        protectedRoutes.register(docsRoutes, {
            prefix: '/:teamspaceId/docs',
        })

        protectedRoutes.register(meetingsRoutes, {
            prefix: '/:teamspaceId/meetings',
        })

    })
}
