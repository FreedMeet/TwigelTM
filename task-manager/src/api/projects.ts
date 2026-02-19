import { apiFetch } from '../helpers/api'
import type { Project } from '../types/project'

export const projectsApi = {

    getAll(teamspaceId: number): Promise<Project[]> {
        return apiFetch<Project[]>(
            `/teamspaces/${teamspaceId}/projects`,
            { requiresAuth: true }
        )
    },

    getById(
        teamspaceId: number,
        projectId: number
    ): Promise<Project> {
        return apiFetch<Project>(
            `/teamspaces/${teamspaceId}/projects/${projectId}`,
            { requiresAuth: true }
        )
    },

}
