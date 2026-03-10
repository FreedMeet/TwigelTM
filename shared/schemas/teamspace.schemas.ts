import { z } from 'zod'

export const createTeamspaceSchema = z.object({
  name: z.string().min(1),
  isPrivate: z.boolean().default(false),
})

export const updateTeamspaceSchema = createTeamspaceSchema.partial()

export type CreateTeamspaceDto = z.infer<typeof createTeamspaceSchema>
export type UpdateTeamspaceDto = z.infer<typeof updateTeamspaceSchema>
