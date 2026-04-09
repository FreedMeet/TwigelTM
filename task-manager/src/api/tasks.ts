import type {CreateTaskDto, UpdateTaskDto} from '@shared/schemas/task.schemas'
import * as api from '../helpers/api'
import type {TaskFullDto} from "@shared/schemas/response.schemas.ts";


const base = (teamspaceId: number, projectId: number) =>
    `/teamspaces/${teamspaceId}/projects/${projectId}/tasks`

export const tasksApi = {
    getAll(teamspaceId: number, projectId: number): Promise<TaskFullDto[]> {
        return api.apiGet<TaskFullDto[]>(base(teamspaceId, projectId), true)
    },

    getAllByTeamspace(teamspaceId: number): Promise<TaskFullDto[]> {
        return api.apiGet<TaskFullDto[]>(`/teamspaces/${teamspaceId}/tasks`, true)
    },

    getById(teamspaceId: number, projectId: number, taskId: number): Promise<TaskFullDto> {
        return api.apiGet<TaskFullDto>(`${base(teamspaceId, projectId)}/${taskId}`, true)
    },

    create(teamspaceId: number, projectId: number, dto: CreateTaskDto): Promise<TaskFullDto> {
        return api.apiPost<TaskFullDto>(base(teamspaceId, projectId), dto, true)
    },

    update(teamspaceId: number, projectId: number, taskId: number, dto: UpdateTaskDto): Promise<TaskFullDto> {
        return api.apiPatch<TaskFullDto>(`${base(teamspaceId, projectId)}/${taskId}`, dto, true)
    },

    delete(teamspaceId: number, projectId: number, taskId: number): Promise<void> {
        return api.apiDelete(`${base(teamspaceId, projectId)}/${taskId}`, true)
    },
}
