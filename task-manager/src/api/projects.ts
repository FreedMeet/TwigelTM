import * as api from "../helpers/api.ts";
import type {CreateProjectDto, UpdateProjectDto} from "@shared/schemas/project.schemas.ts";
import type {AddProjectMemberDto, UpdateProjectMemberDto} from '@shared/schemas/projectMember.schemas.ts';
import type {ProjectCompactDto, UserCompactDto} from "@shared/schemas/response.schemas.ts";


export const projectsApi = {
    getAll: (teamspaceId: number, memberOnly = false) => {
        const params = memberOnly ? '?memberOnly=true' : '';
        return api.apiGet<ProjectCompactDto[]>(`/teamspaces/${teamspaceId}/projects${params}`, true);
    },
    getById(teamspaceId: number, projectId: number): Promise<ProjectCompactDto> {
        return api.apiGet<ProjectCompactDto>(`/teamspaces/${teamspaceId}/projects/${projectId}`, true)
    },
    create(teamspaceId: number, dto: CreateProjectDto): Promise<ProjectCompactDto> {
        return api.apiPost<ProjectCompactDto>(`/teamspaces/${teamspaceId}/projects`, dto, true)
    },
    update(teamspaceId: number, projectId: number, dto: UpdateProjectDto): Promise<ProjectCompactDto> {
        return api.apiPatch<ProjectCompactDto>(`/teamspaces/${teamspaceId}/projects/${projectId}`, dto, true)
    },
    delete(teamspaceId: number, projectId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/projects/${projectId}`, true)
    },
    addMember(teamspaceId: number, projectId: number, dto: AddProjectMemberDto): Promise<UserCompactDto> {
        return api.apiPost<UserCompactDto>(`/teamspaces/${teamspaceId}/projects/${projectId}/members`, dto, true)
    },
    removeMember(teamspaceId: number, projectId: number, userId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/projects/${projectId}/members/${userId}`, true)
    },
    updateMember(teamspaceId: number, projectId: number, userId: number, dto: UpdateProjectMemberDto): Promise<UserCompactDto> {
        return api.apiPatch<UserCompactDto>(`/teamspaces/${teamspaceId}/projects/${projectId}/members/${userId}`, dto, true)
    },
}
