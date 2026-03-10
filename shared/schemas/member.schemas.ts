import { z } from 'zod'
import { UserRole } from '../types/enums'

export const addTeamspaceMemberSchema = z.object({
  userId: z.number().int(),
  role: z.enum(UserRole).default(UserRole.viewer),
})

export const updateTeamspaceMemberRoleSchema = z.object({
  role: z.enum(UserRole),
})

export type AddTeamspaceMemberDto = z.infer<typeof addTeamspaceMemberSchema>
export type UpdateTeamspaceMemberRoleDto = z.infer<typeof updateTeamspaceMemberRoleSchema>
