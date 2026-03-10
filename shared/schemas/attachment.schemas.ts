import { z } from 'zod'

export const createAttachmentSchema = z.object({
  name: z.string().min(1),
  url: z.url(),
  type: z.string().min(1),
  projectId: z.number().int().optional(),
  taskId: z.number().int().optional(),
  docId: z.number().int().optional(),
  meetingId: z.number().int().optional(),
})

export type CreateAttachmentDto = z.infer<typeof createAttachmentSchema>
