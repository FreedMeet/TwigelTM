import { z } from 'zod'
import { EntityType } from '../types/enums'

export const createTagSchema = z.object({
  name: z.string().min(1),
})

export const addTagToEntitySchema = z.object({
  tagId: z.number().int(),
  entityId: z.number().int(),
  entityType: z.enum(EntityType),
})

export type CreateTagDto = z.infer<typeof createTagSchema>
export type AddTagToEntityDto = z.infer<typeof addTagToEntitySchema>
