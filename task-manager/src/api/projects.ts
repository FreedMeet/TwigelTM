import type { ProjectWithDetails as Project } from '@shared/types/models'
import * as api from "../helpers/api.ts";
import type { CreateProjectDto, UpdateProjectDto } from "@shared/schemas/project.schemas.ts";
import type { AddProjectMemberDto, UpdateProjectMemberDto } from '@shared/schemas/projectMember.schemas.ts';
type ProjectMember = Project['members'][number]

export const projectsApi = {
    getAll: (teamspaceId: number, memberOnly = false) => {
        const params = memberOnly ? '?memberOnly=true' : '';
        return api.apiGet<Project[]>(`/teamspaces/${teamspaceId}/projects${params}`, true);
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
    addMember(teamspaceId: number, projectId: number, dto: AddProjectMemberDto): Promise<ProjectMember> {
        return api.apiPost<ProjectMember>(`/teamspaces/${teamspaceId}/projects/${projectId}/members`, dto, true)
    },
    removeMember(teamspaceId: number, projectId: number, userId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/projects/${projectId}/members/${userId}`, true)
    },
    updateMember(teamspaceId: number, projectId: number, userId: number, dto: UpdateProjectMemberDto): Promise<ProjectMember> {
        return api.apiPatch<ProjectMember>(`/teamspaces/${teamspaceId}/projects/${projectId}/members/${userId}`, dto, true)
    },
}
