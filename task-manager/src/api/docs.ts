import type { DocWithDetails as Doc } from "@shared/types/models.ts";
import * as api from "../helpers/api.ts";
import type { CreateDocDto, UpdateDocDto } from "@shared/schemas/doc.schemas.ts";


export const docsApi = {

    getAll(teamspaceId: number): Promise<Doc[]> {
        return api.apiGet<Doc[]>(`/teamspaces/${teamspaceId}/docs`, true)
    },

    getById(teamspaceId: number, docId: number): Promise<Doc> {
        return api.apiGet<Doc>(`/teamspaces/${teamspaceId}/docs/${docId}`, true)
    },

    create(teamspaceId: number, dto: CreateDocDto): Promise<Doc> {
        return api.apiPost<Doc>(`/teamspaces/${teamspaceId}/docs`, dto, true)
    },

    update(teamspaceId: number, docId: number, dto: UpdateDocDto): Promise<Doc> {
        return api.apiPatch<Doc>(`/teamspaces/${teamspaceId}/docs/${docId}`, dto, true)
    },

    delete(teamspaceId: number, docId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/docs/${docId}`, true)
    },
}
