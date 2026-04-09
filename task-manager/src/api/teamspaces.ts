import * as api from '../helpers/api.ts'
import type {CreateTeamspaceDto, UpdateTeamspaceDto} from '@shared/schemas/teamspace.schemas.ts'
import type {TeamspaceFullDto} from "@shared/schemas/response.schemas.ts";


export const teamspacesApi = {
    getAll(): Promise<TeamspaceFullDto[]> {
        return api.apiGet<TeamspaceFullDto[]>('/teamspaces', true)
    },

    getById(teamspaceId: number): Promise<TeamspaceFullDto> {
        return api.apiGet<TeamspaceFullDto>(`/teamspaces/${teamspaceId}`, true)
    },

    create(dto: CreateTeamspaceDto): Promise<TeamspaceFullDto> {
        return api.apiPost<TeamspaceFullDto>('/teamspaces', dto, true)
    },

    update(teamspaceId: number, dto: UpdateTeamspaceDto): Promise<TeamspaceFullDto> {
        return api.apiPatch<TeamspaceFullDto>(`/teamspaces/${teamspaceId}`, dto, true)
    },

    delete(teamspaceId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}`, true)
    },
}
