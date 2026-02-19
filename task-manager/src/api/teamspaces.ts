import { apiFetch } from '../helpers/api';
import type {Teamspace} from "../types/teamspace.ts";


export const teamspacesApi = {
    getAll(): Promise<Teamspace[]> {
        return apiFetch<Teamspace[]>(`/teamspaces`, {
            requiresAuth: true,
        });
    },

    // getById(projectId: number, taskId: number): Promise<Teamspace> {
    //     return apiGet<Teamspace>(`/teamspaces/${taskId}`, true);
    // },
    //
    // create(projectId: number, data: CreateTaskDTO): Promise<Task> {
    //     return apiPost<Task>(`/projects/${projectId}/tasks`, data, true);
    // },
    //
    // update(projectId: number, taskId: number, data: UpdateTaskDTO): Promise<Task> {
    //     return apiPatch<Task>(`/projects/${projectId}/tasks/${taskId}`, data, true);
    // },
    //
    // delete(projectId: number, taskId: number): Promise<void> {
    //     return apiDelete(`/projects/${projectId}/tasks/${taskId}`, true);
    // },
};