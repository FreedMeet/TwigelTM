import { z } from 'zod'
import { Status, Priority } from '../types/enums'

export const createTaskSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  status: z.enum(Status).default(Status.not_started),
  priority: z.enum(Priority).default(Priority.low),
  summary: z.string().optional(),
  dueDate: z.iso.datetime().optional(),
  estimatedTime: z.number().int().positive().optional(),
  actualTime: z.number().int().positive().optional(),
  projectId: z.number().int(),
  parentTaskId: z.number().int().optional(),
  assigneeIds: z.array(z.number().int()).optional(),
})

export const updateTaskSchema = createTaskSchema.partial().omit({ projectId: true }).extend({
  status: z.enum(Status).optional(),
  priority: z.enum(Priority).optional(),
})

export type CreateTaskDto = z.infer<typeof createTaskSchema>
export type UpdateTaskDto = z.infer<typeof updateTaskSchema>
