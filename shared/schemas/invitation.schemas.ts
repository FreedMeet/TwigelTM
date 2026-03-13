import { z } from 'zod'
import { UserRole } from '../types/enums'

export const createInvitationSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('byUserId'),
    userId: z.number().int(),
    role: z.enum(UserRole).default(UserRole.viewer),
  }),
  z.object({
    type: z.literal('byEmail'),
    email: z.string().email(),
    role: z.enum(UserRole).default(UserRole.viewer),
  }),
])

export const acceptInvitationSchema = z.object({
  token: z.uuid(),
})

export type CreateInvitationDto = z.infer<typeof createInvitationSchema>
export type AcceptInvitationDto = z.infer<typeof acceptInvitationSchema>
