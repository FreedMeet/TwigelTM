import * as api from "../helpers/api.ts";
import type {Project} from "../types/project.ts";
import type {Priority, Status} from "../types/enums.ts";

export interface CreateProjectDto {
    name: string
    description?: string
    status: Status
    priority: Priority
    startDate?: string
    endDate?: string
    budget?: number
    progress?: number
    category?: string
    teamspaceId: number
}

export type UpdateProjectDto = Partial<Omit<CreateProjectDto, 'teamspaceId'>>

export const projectsApi = {

    getAll(teamspaceId: number): Promise<Project[]> {
        return api.apiGet<Project[]>(`/teamspaces/${teamspaceId}/projects`, true)
    },

    getById(teamspaceId: number, projectId: number): Promise<Project> {
        return api.apiGet<Project>(`/teamspaces/${teamspaceId}/projects/${projectId}`, true)
    },

    create(teamspaceId: number, dto: CreateProjectDto): Promise<Project> {
        return api.apiPost<Project>(`/teamspaces/${teamspaceId}/projects`, dto, true)
    },

    update(teamspaceId: number, projectId: number, dto: UpdateProjectDto): Promise<Project> {
        return api.apiPatch<Project>(`/teamspaces/${teamspaceId}/projects/${projectId}`, dto, true)
    },

    delete(teamspaceId: number, projectId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/projects/${projectId}`, true)
    },

}