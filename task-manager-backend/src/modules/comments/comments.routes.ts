import { FastifyInstance } from 'fastify'
import * as controller from './comments.controller'
import { z } from 'zod'

export const createCommentSchema = z.object({
    text: z.string().min(1),
})

export const updateCommentSchema = createCommentSchema.partial()

export type CreateCommentDto = z.infer<typeof createCommentSchema>
export type UpdateCommentDto = z.infer<typeof updateCommentSchema>

export default async function commentRoutes(app: FastifyInstance) {
    // Вложенные роуты — entity и entityId приходят из params родителя
    app.get('/', controller.getComments)
    app.post('/', controller.createComment)
    app.patch('/:commentId', controller.updateComment)
    app.delete('/:commentId', controller.deleteComment)
}