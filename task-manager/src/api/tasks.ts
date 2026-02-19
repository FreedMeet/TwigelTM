import {
    apiFetch,
    apiPost,
    apiPatch,
    apiDelete,
} from '../helpers/api'

import type {Task} from '../types/task'

export interface CreateTaskDTO {
    title: string
    description?: string

    [key: string]: unknown
}

export interface UpdateTaskDTO {
    title?: string
    description?: string
    completed?: boolean

    [key: string]: unknown
}

const base = (teamspaceId: number, projectId: number) =>
    `/teamspaces/${teamspaceId}/projects/${projectId}/tasks`

export const tasksApi = {

    getAll(
        teamspaceId: number,
        projectId: number
    ): Promise<Task[]> {
        return apiFetch<Task[]>(
            base(teamspaceId, projectId),
            {requiresAuth: true}
        )
    },

    getById(
        teamspaceId: number,
        projectId: number,
        taskId: number
    ): Promise<Task> {
        return apiFetch<Task>(
            `${base(teamspaceId, projectId)}/${taskId}`,
            {requiresAuth: true}
        )
    },

    create(
        teamspaceId: number,
        projectId: number,
        data: CreateTaskDTO
    ): Promise<Task> {
        return apiPost<Task>(
            base(teamspaceId, projectId),
            data,
            true
        )
    },

    update(
        teamspaceId: number,
        projectId: number,
        taskId: number,
        data: UpdateTaskDTO
    ): Promise<Task> {
        return apiPatch<Task>(
            `${base(teamspaceId, projectId)}/${taskId}`,
            data,
            true
        )
    },

    delete(
        teamspaceId: number,
        projectId: number,
        taskId: number
    ): Promise<void> {
        return apiDelete(
            `${base(teamspaceId, projectId)}/${taskId}`,
            true
        )
    },

}
