import { z } from 'zod'
import { MeetingType, MeetingStatus, RecurringPattern } from '../types/enums'

export const createMeetingSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  startTime: z.iso.datetime(),
  type: z.enum(MeetingType),
  status: z.enum(MeetingStatus).default(MeetingStatus.scheduled),
  location: z.string().optional(),
  meetingUrl: z.url().optional(),
  agenda: z.array(z.string()).default([]),
  notes: z.string().optional(),
  isRecurring: z.boolean().default(false),
  recurringPattern: z.enum(RecurringPattern).optional(),
  reminderMinutes: z.number().int().default(15),
  category: z.string().optional(),
  teamspaceId: z.number().int(),
  participantIds: z.array(z.number().int()).optional(),
})

export const updateMeetingSchema = createMeetingSchema.partial().omit({ teamspaceId: true }).extend({
  status: z.enum(MeetingStatus).optional(),
  type: z.enum(MeetingType).optional(),
})


export type CreateMeetingDto = z.infer<typeof createMeetingSchema>
export type UpdateMeetingDto = z.infer<typeof updateMeetingSchema>
