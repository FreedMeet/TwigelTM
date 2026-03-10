import { z } from 'zod'
import { UserRole } from '../types/enums'

export const createInvitationSchema = z.object({
  email: z.email().optional(),
  role: z.enum(UserRole).default(UserRole.viewer),
  teamspaceId: z.number().int(),
  expiresAt: z.iso.datetime(),
})

export const acceptInvitationSchema = z.object({
  token: z.uuid(),
})

export type CreateInvitationDto = z.infer<typeof createInvitationSchema>
export type AcceptInvitationDto = z.infer<typeof acceptInvitationSchema>
