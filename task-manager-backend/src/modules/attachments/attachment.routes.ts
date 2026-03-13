import { FastifyInstance } from 'fastify'
import * as controller from './attachment.controller'
import { EntityType } from '@shared/types/enums'


export function attachmentRoutes(entity: EntityType, paramName: string) {
    return async function(app: FastifyInstance) {
        const config = { entity, paramName }

        app.get('/', { config }, controller.getAttachments)
        app.post('/', { config }, controller.uploadAttachment)
        app.delete('/:attachmentId', { config }, controller.deleteAttachment)
    }
}
