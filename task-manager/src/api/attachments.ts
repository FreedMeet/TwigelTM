import type { Attachment } from "@shared/types/models.ts";
import type { EntityType } from "@shared/types/enums.ts"
import * as api from "../helpers/api.ts";

export interface AttachmentMeta { projectId?: number }

function entityPath(teamspaceId: number, entity: EntityType, entityId: number, meta?: AttachmentMeta) {
    if (entity === 'task' && meta?.projectId) {
        return `/teamspaces/${teamspaceId}/projects/${meta.projectId}/tasks/${entityId}/attachments`
    }
    return `/teamspaces/${teamspaceId}/${entity}s/${entityId}/attachments`
}

export const attachmentsApi = {

    getAll(teamspaceId: number, entity: EntityType, entityId: number, meta?: AttachmentMeta): Promise<Attachment[]> {
        return api.apiGet<Attachment[]>(entityPath(teamspaceId, entity, entityId, meta), true)
    },

    upload(teamspaceId: number, entity: EntityType, entityId: number, file: File, meta?: AttachmentMeta): Promise<Attachment> {
        const formData = new FormData()
        formData.append('file', file)
        return api.apiUpload<Attachment>(entityPath(teamspaceId, entity, entityId, meta), formData)
    },

    delete(teamspaceId: number, entity: EntityType, entityId: number, attachmentId: number, meta?: AttachmentMeta): Promise<void> {
        return api.apiDelete<void>(`${entityPath(teamspaceId, entity, entityId, meta)}/${attachmentId}`, true)
    },
}
