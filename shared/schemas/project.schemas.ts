import { z } from 'zod'
import { Status, Priority } from '../types/enums'

export const createProjectSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(Status).default(Status.not_started),
  priority: z.enum(Priority).default(Priority.low),
  startDate: z.iso.datetime().optional(),
  endDate: z.iso.datetime().optional(),
  budget: z.number().positive().optional(),
  progress: z.number().min(0).max(100).default(0),
  category: z.string().optional(),
  teamspaceId: z.number().int(),
})

export const updateProjectSchema = createProjectSchema.partial().omit({ teamspaceId: true })

export type CreateProjectDto = z.infer<typeof createProjectSchema>
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>
