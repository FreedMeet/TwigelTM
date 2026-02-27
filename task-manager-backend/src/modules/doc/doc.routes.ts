import { FastifyInstance } from 'fastify'
import * as controller from './doc.controller'
import {z} from "zod";
import {DocStatus, DocType} from "../../../generated/prisma/enums";
import commentRoutes from "../comments/comments.routes";
import {attachmentRoutes} from "../attachments/attachment.routes";

export const createDocSchema = z.object({
    title: z.string().min(1),
    content: z.string(),
    type: z.enum(DocType),
    status: z.enum(DocStatus).default(DocStatus.draft),
    category: z.string().optional(),
    wordCount: z.number().int().default(0),
    readTime: z.number().int().default(0),
})

export const updateDocSchema = createDocSchema.partial()

export type CreateDocDto = z.infer<typeof createDocSchema>
export type UpdateDocDto = z.infer<typeof updateDocSchema>

export default async function docsRoutes(app: FastifyInstance) {
    app.get('/', controller.getDocs)
    app.get('/:docId', controller.getDocById)
    app.post('/', controller.createDoc)
    app.patch('/:docId', controller.updateDoc)
    app.delete('/:docId', controller.deleteDoc)

    app.register(commentRoutes, { prefix: '/:docId/comments' })
    app.register(attachmentRoutes('doc', 'docId'), { prefix: '/:docId/attachments' })
}
