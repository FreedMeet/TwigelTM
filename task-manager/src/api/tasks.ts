import * as api from '../helpers/api'
import type {Task} from '../types/task'
import type {Priority, Status} from '../types/enums'

export interface CreateTaskDto {
    name: string
    description?: string
    status: Status
    priority: Priority
    summary?: string
    dueDate?: string
    estimatedTime?: number
    actualTime?: number
    completedAt?: string
    parentTaskId?: number
    assigneeIds?: number[]
}

export type UpdateTaskDto = Partial<CreateTaskDto>

const base = (teamspaceId: number, projectId: number) =>
    `/teamspaces/${teamspaceId}/projects/${projectId}/tasks`

export const tasksApi = {

    getAll(teamspaceId: number, projectId: number): Promise<Task[]> {
        return api.apiGet<Task[]>(base(teamspaceId, projectId), true)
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