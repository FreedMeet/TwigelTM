import { z } from 'zod'

export const createTaskDependencySchema = z.object({
  fromId: z.number().int(),
  toId: z.number().int(),
})

export type CreateTaskDependencyDto = z.infer<typeof createTaskDependencySchema>
