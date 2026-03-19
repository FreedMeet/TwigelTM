import { z } from 'zod'
import { DocType, DocStatus } from '../types/enums'

export const createDocSchema = z.object({
  title: z.string().min(1),
  content: z.string(),
  type: z.enum(DocType),
  status: z.enum(DocStatus).default(DocStatus.draft),
  category: z.string().optional(),
  teamspaceId: z.number().int(),
  projectId: z.number().int().nullable().optional(),
  taskId: z.number().int().nullable().optional(),
})

export const updateDocSchema = createDocSchema.partial().omit({ teamspaceId: true }).extend({
  status: z.enum(DocStatus).optional(),
  type: z.enum(DocType).optional(),
})


export type CreateDocDto = z.infer<typeof createDocSchema>
export type UpdateDocDto = z.infer<typeof updateDocSchema>
