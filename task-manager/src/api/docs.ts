import type {Doc} from "../types/doc.ts";
import type {DocStatus, DocType} from "../types/enums.ts";
import * as api from "../helpers/api.ts";

export interface CreateDocDto {
    title: string;
    content: string;
    type: DocType
    status: DocStatus;
    category?: string;
    wordCount?: number;
    readTime?: number;

    updatedAt?: string;
}

export type UpdateDocDto = Partial<Omit<CreateDocDto, 'teamspaceId'>>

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
