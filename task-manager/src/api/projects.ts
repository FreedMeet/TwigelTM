import {apiFetch} from '../helpers/api'
import type {Project} from '../types/project'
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
        return apiFetch<Project[]>(
            `/teamspaces/${teamspaceId}/projects`,
            {requiresAuth: true}
        )
    },

    getById(teamspaceId: number, projectId: number): Promise<Project> {
        return apiFetch<Project>(
            `/teamspaces/${teamspaceId}/projects/${projectId}`,
            {requiresAuth: true}
        )
    },

    create(teamspaceId: number, dto: CreateProjectDto): Promise<Project> {
        return apiFetch<Project>(
            `/teamspaces/${teamspaceId}/projects`,
            {requiresAuth: true, method: 'POST', body: dto}
        )
    },

    update(teamspaceId: number, projectId: number, dto: UpdateProjectDto): Promise<Project> {
        return apiFetch<Project>(
            `/teamspaces/${teamspaceId}/projects/${projectId}`,
            {requiresAuth: true, method: 'PATCH', body: dto}
        )
    },

    delete(teamspaceId: number, projectId: number): Promise<void> {
        return apiFetch<void>(
            `/teamspaces/${teamspaceId}/projects/${projectId}`,
            {requiresAuth: true, method: 'DELETE'}
        )
    },

}