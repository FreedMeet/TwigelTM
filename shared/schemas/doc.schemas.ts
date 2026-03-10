import { z } from 'zod'
import { DocType, DocStatus } from '../types/enums'

export const createDocSchema = z.object({
  title: z.string().min(1),
  content: z.string(),
  type: z.enum(DocType),
  status: z.enum(DocStatus).default(DocStatus.draft),
  category: z.string().optional(),
  teamspaceId: z.number().int(),
})

export const updateDocSchema = createDocSchema.partial().omit({ teamspaceId: true })

export type CreateDocDto = z.infer<typeof createDocSchema>
export type UpdateDocDto = z.infer<typeof updateDocSchema>
