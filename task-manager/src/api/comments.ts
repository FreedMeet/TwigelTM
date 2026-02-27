import type { Comment } from "../types/comment.ts";
import * as api from "../helpers/api.ts";

export type EntityType = 'tasks' | 'projects' | 'docs' | 'meetings'

export interface CreateCommentDto {
    text: string;
}

export type UpdateCommentDto = Partial<CreateCommentDto>

function entityPath(teamspaceId: number, entity: EntityType, entityId: number) {
    return `/teamspaces/${teamspaceId}/${entity}/${entityId}/comments`
}

export const commentsApi = {

    getAll(teamspaceId: number, entity: EntityType, entityId: number): Promise<Comment[]> {
        return api.apiGet<Comment[]>(entityPath(teamspaceId, entity, entityId), true)
    },

    create(teamspaceId: number, entity: EntityType, entityId: number, dto: CreateCommentDto): Promise<Comment> {
        return api.apiPost<Comment>(entityPath(teamspaceId, entity, entityId), dto, true)
    },

    update(teamspaceId: number, commentId: number, entity: EntityType, entityId: number, dto: UpdateCommentDto): Promise<Comment> {
        return api.apiPatch<Comment>(`${entityPath(teamspaceId, entity, entityId)}/${commentId}`, dto, true)
    },

    delete(teamspaceId: number, entity: EntityType, entityId: number, commentId: number): Promise<void> {
        return api.apiDelete<void>(`${entityPath(teamspaceId, entity, entityId)}/${commentId}`, true)
    },
}