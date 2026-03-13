import type { MemberWithUser as TeamspaceUsersRole } from '@shared/types/models.ts'
import * as api from '../helpers/api.ts'
import type { AddTeamspaceMemberDto, UpdateTeamspaceMemberRoleDto } from '@shared/schemas/member.schemas.ts'


export const membersApi = {
    getAll(teamspaceId: number): Promise<TeamspaceUsersRole[]> {
        return api.apiGet<TeamspaceUsersRole[]>(`/teamspaces/${teamspaceId}/members`, true)
    },

    getById(teamspaceId: number, userId: number): Promise<TeamspaceUsersRole> {
        return api.apiGet<TeamspaceUsersRole>(`/teamspaces/${teamspaceId}/members/${userId}`, true)
    },

    add(teamspaceId: number, dto: AddTeamspaceMemberDto): Promise<TeamspaceUsersRole> {
        return api.apiPost<TeamspaceUsersRole>(`/teamspaces/${teamspaceId}/members`, dto, true)
    },

    update(teamspaceId: number, userId: number, dto: UpdateTeamspaceMemberRoleDto): Promise<TeamspaceUsersRole> {
        return api.apiPatch<TeamspaceUsersRole>(`/teamspaces/${teamspaceId}/members/${userId}`, dto, true)
    },

    remove(teamspaceId: number, userId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/members/${userId}`, true)
    },
}
