import type { TeamspaceUsersRole } from '../types/teamspace.ts'
import * as api from '../helpers/api.ts'
import type { UserRole } from "../types/enums.ts";

export interface CreateMembersDto {
    userId: number
    role: UserRole
}

export type UpdateMembersDto = Partial<CreateMembersDto>

export const membersApi = {
    getAll(teamspaceId: number): Promise<TeamspaceUsersRole[]> {
        return api.apiGet<TeamspaceUsersRole[]>(`/teamspaces/${teamspaceId}/members`, true)
    },

    getById(teamspaceId: number, userId: number): Promise<TeamspaceUsersRole> {
        return api.apiGet<TeamspaceUsersRole>(`/teamspaces/${teamspaceId}/members/${userId}`, true)
    },

    add(teamspaceId: number, dto: CreateMembersDto): Promise<TeamspaceUsersRole> {
        return api.apiPost<TeamspaceUsersRole>(`/teamspaces/${teamspaceId}/members`, dto, true)
    },

    update(teamspaceId: number, userId: number, dto: UpdateMembersDto): Promise<TeamspaceUsersRole> {
        return api.apiPatch<TeamspaceUsersRole>(`/teamspaces/${teamspaceId}/members/${userId}`, dto, true)
    },

    remove(teamspaceId: number, userId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/members/${userId}`, true)
    },
}
