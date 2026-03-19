import { z } from 'zod'
import { MembershipStatus } from '../types/enums'

export const addProjectMemberSchema = z.object({
  userId: z.number().int().positive(),
  status: z.nativeEnum(MembershipStatus).default(MembershipStatus.pending),
})

export const updateProjectMemberSchema = z.object({
  status: z.nativeEnum(MembershipStatus),
})

export type AddProjectMemberDto = z.infer<typeof addProjectMemberSchema>
export type UpdateProjectMemberDto = z.infer<typeof updateProjectMemberSchema>
