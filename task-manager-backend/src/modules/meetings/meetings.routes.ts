import { FastifyInstance } from 'fastify'
import * as controller from './meetings.controller'
import { z } from "zod";
import { MeetingStatus, MeetingType, RecurringPattern } from "../../../generated/prisma/enums";
import commentRoutes from "../comments/comments.routes";
import { attachmentRoutes } from "../attachments/attachment.routes";

export const createMeetingSchema = z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    startTime: z.iso.datetime(),
    type: z.enum(MeetingType),
    status: z.enum(MeetingStatus).default(MeetingStatus.scheduled),
    location: z.string().optional(),
    meetingUrl: z.string().optional(),
    agenda: z.array(z.string()),
    notes: z.string().optional(),
    isRecurring: z.boolean().default(false),
    recurringPattern: z.enum(RecurringPattern).optional(),
    reminderMinutes: z.number().int().min(0).max(60).default(15),
    category: z.string().optional(),
    participantsIds: z.array(z.number().int().positive()),
})

export const updateMeetingSchema = createMeetingSchema.partial()

export type CreateMeetingDto = z.infer<typeof createMeetingSchema>
export type UpdateMeetingDto = z.infer<typeof updateMeetingSchema>

export default async function meetingsRoutes(app: FastifyInstance) {
    app.get('/', controller.getMeetings)
    app.get('/:meetingId', controller.getMeetingById)
    app.post('/', controller.createMeeting)
    app.patch('/:meetingId', controller.updateMeeting)
    app.delete('/:meetingId', controller.deleteMeeting)

    app.register(commentRoutes, { prefix: '/:meetingId/comments' })
    app.register(attachmentRoutes('meeting', 'meetingId'), { prefix: '/:meetingId/attachments' })
}
