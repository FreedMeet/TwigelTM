import { FastifyInstance } from 'fastify'
import * as controller from './attachment.controller'

export type EntityType = 'project' | 'task' | 'doc' | 'meeting'

/**
 * Фабрика роутов вложений. Используй так:
 *
 *   app.register(attachmentRoutes('doc'), { prefix: '/:docId/attachments' })
 *
 * Роуты:
 *   GET    /  — список вложений
 *   POST   /  — загрузить файл (multipart/form-data, поле "file")
 *   DELETE /:attachmentId — удалить вложение + файл с диска
 */
export function attachmentRoutes(entity: EntityType, paramName: string) {
    return async function (app: FastifyInstance) {
        const config = { entity, paramName }

        app.get('/', { config }, controller.getAttachments)
        app.post('/', { config }, controller.uploadAttachment)
        app.delete('/:attachmentId', { config }, controller.deleteAttachment)
    }
}