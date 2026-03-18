import type { CreateTaskDto, UpdateTaskDto } from '@shared/schemas/task.schemas'
import * as api from '../helpers/api'
import type { TaskWithDependencies as Task } from '@shared/types/models.ts'


const base = (teamspaceId: number, projectId: number) =>
    `/teamspaces/${teamspaceId}/projects/${projectId}/tasks`

export const tasksApi = {
    getAll(teamspaceId: number, projectId: number): Promise<Task[]> {
        return api.apiGet<Task[]>(base(teamspaceId, projectId), true)
    },

    getAllByTeamspace(teamspaceId: number): Promise<Task[]> {
        return api.apiGet<Task[]>(`/teamspaces/${teamspaceId}/tasks`, true)
    },

    getById(teamspaceId: number, projectId: number, taskId: number): Promise<Task> {
        return api.apiGet<Task>(`${base(teamspaceId, projectId)}/${taskId}`, true)
    },

    create(teamspaceId: number, projectId: number, dto: CreateTaskDto): Promise<Task> {
        return api.apiPost<Task>(base(teamspaceId, projectId), dto, true)
    },

    update(teamspaceId: number, projectId: number, taskId: number, dto: UpdateTaskDto): Promise<Task> {
        return api.apiPatch<Task>(`${base(teamspaceId, projectId)}/${taskId}`, dto, true)
    },

    delete(teamspaceId: number, projectId: number, taskId: number): Promise<void> {
        return api.apiDelete(`${base(teamspaceId, projectId)}/${taskId}`, true)
    },
}
