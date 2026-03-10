import { z } from 'zod'

export const createCommentSchema = z.object({
  text: z.string().min(1),
  projectId: z.number().int().optional(),
  taskId: z.number().int().optional(),
  docId: z.number().int().optional(),
  meetingId: z.number().int().optional(),
})

export const updateCommentSchema = z.object({
  text: z.string().min(1),
})

export type CreateCommentDto = z.infer<typeof createCommentSchema>
export type UpdateCommentDto = z.infer<typeof updateCommentSchema>
