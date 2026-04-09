import * as api from "../helpers/api.ts";
import type {CreateDocDto, UpdateDocDto} from "@shared/schemas/doc.schemas.ts";
import type {DocCompactDto} from "@shared/schemas/response.schemas.ts";


export const docsApi = {

    getAll(teamspaceId: number): Promise<DocCompactDto[]> {
        return api.apiGet<DocCompactDto[]>(`/teamspaces/${teamspaceId}/docs`, true)
    },

    getById(teamspaceId: number, docId: number): Promise<DocCompactDto> {
        return api.apiGet<DocCompactDto>(`/teamspaces/${teamspaceId}/docs/${docId}`, true)
    },

    create(teamspaceId: number, dto: CreateDocDto): Promise<DocCompactDto> {
        return api.apiPost<DocCompactDto>(`/teamspaces/${teamspaceId}/docs`, dto, true)
    },

    update(teamspaceId: number, docId: number, dto: UpdateDocDto): Promise<DocCompactDto> {
        return api.apiPatch<DocCompactDto>(`/teamspaces/${teamspaceId}/docs/${docId}`, dto, true)
    },

    delete(teamspaceId: number, docId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/docs/${docId}`, true)
    },
}
