import { z } from 'zod'
import { EntityType } from '../types/enums'

export const addFavoriteSchema = z.object({
  entityId: z.number().int(),
  entityType: z.enum(EntityType),
})

export type AddFavoriteDto = z.infer<typeof addFavoriteSchema>
