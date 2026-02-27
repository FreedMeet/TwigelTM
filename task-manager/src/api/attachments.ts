import type { Attachment } from "../types/attachment.ts";
import * as api from "../helpers/api.ts";

export type EntityType = 'tasks' | 'projects' | 'docs' | 'meetings'
export interface AttachmentMeta { projectId?: number }

function entityPath(teamspaceId: number, entity: EntityType, entityId: number, meta?: AttachmentMeta) {
    if (entity === 'tasks' && meta?.projectId) {
        return `/teamspaces/${teamspaceId}/projects/${meta.projectId}/tasks/${entityId}/attachments`
    }
    return `/teamspaces/${teamspaceId}/${entity}/${entityId}/attachments`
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