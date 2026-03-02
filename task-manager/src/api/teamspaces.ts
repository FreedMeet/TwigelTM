import type {Teamspace} from '../types/teamspace.ts'
import * as api from '../helpers/api.ts'

export interface CreateTeamspaceDto {
    name: string
    isPrivate?: boolean
}

export type UpdateTeamspaceDto = Partial<CreateTeamspaceDto>

export const teamspacesApi = {
    getAll(): Promise<Teamspace[]> {
        return api.apiGet<Teamspace[]>('/teamspaces', true)
    },

    getById(teamspaceId: number): Promise<Teamspace> {
        return api.apiGet<Teamspace>(`/teamspaces/${teamspaceId}`, true)
    },

    create(dto: CreateTeamspaceDto): Promise<Teamspace> {
        return api.apiPost<Teamspace>('/teamspaces', dto, true)
    },

    update(teamspaceId: number, dto: UpdateTeamspaceDto): Promise<Teamspace> {
        return api.apiPatch<Teamspace>(`/teamspaces/${teamspaceId}`, dto, true)
    },

    delete(teamspaceId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}`, true)
    },
}