import * as api from '../helpers/api.ts'
import type {AddTeamspaceMemberDto, UpdateTeamspaceMemberRoleDto} from '@shared/schemas/member.schemas.ts'
import type {TeamspaceMemberDto} from "@shared/schemas/response.schemas.ts";


export const membersApi = {
    getAll(teamspaceId: number): Promise<TeamspaceMemberDto[]> {
        return api.apiGet<TeamspaceMemberDto[]>(`/teamspaces/${teamspaceId}/members`, true)
    },

    getById(teamspaceId: number, userId: number): Promise<TeamspaceMemberDto> {
        return api.apiGet<TeamspaceMemberDto>(`/teamspaces/${teamspaceId}/members/${userId}`, true)
    },

    add(teamspaceId: number, dto: AddTeamspaceMemberDto): Promise<TeamspaceMemberDto> {
        return api.apiPost<TeamspaceMemberDto>(`/teamspaces/${teamspaceId}/members`, dto, true)
    },

    update(teamspaceId: number, userId: number, dto: UpdateTeamspaceMemberRoleDto): Promise<TeamspaceMemberDto> {
        return api.apiPatch<TeamspaceMemberDto>(`/teamspaces/${teamspaceId}/members/${userId}`, dto, true)
    },

    remove(teamspaceId: number, userId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/members/${userId}`, true)
    },
}
