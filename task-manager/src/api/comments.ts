import type {EntityType} from "@shared/types/enums.ts"
import * as api from "../helpers/api.ts";
import type {CreateCommentDto, UpdateCommentDto} from "@shared/schemas/comment.schemas.ts";
import type {CommentDto} from "@shared/schemas/response.schemas.ts";

export interface CommentMeta {
    projectId?: number
}

function entityPath(teamspaceId: number, entity: EntityType, entityId: number, meta?: CommentMeta) {
    if (entity === 'task' && meta?.projectId) {
        return `/teamspaces/${teamspaceId}/projects/${meta.projectId}/tasks/${entityId}/comments`
    }
    return `/teamspaces/${teamspaceId}/${entity}s/${entityId}/comments`
}

export const commentsApi = {

    getAll(teamspaceId: number, entity: EntityType, entityId: number, meta?: CommentMeta): Promise<CommentDto[]> {
        return api.apiGet<CommentDto[]>(entityPath(teamspaceId, entity, entityId, meta), true)
    },

    create(teamspaceId: number, entity: EntityType, entityId: number, dto: CreateCommentDto, meta?: CommentMeta): Promise<CommentDto> {
        return api.apiPost<CommentDto>(entityPath(teamspaceId, entity, entityId, meta), dto, true)
    },

    update(teamspaceId: number, commentId: number, entity: EntityType, entityId: number, dto: UpdateCommentDto, meta?: CommentMeta): Promise<CommentDto> {
        return api.apiPatch<CommentDto>(`${entityPath(teamspaceId, entity, entityId, meta)}/${commentId}`, dto, true)
    },

    delete(teamspaceId: number, entity: EntityType, entityId: number, commentId: number, meta?: CommentMeta): Promise<void> {
        return api.apiDelete<void>(`${entityPath(teamspaceId, entity, entityId, meta)}/${commentId}`, true)
    },
}
