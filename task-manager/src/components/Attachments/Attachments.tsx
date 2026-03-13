import { useEffect, useState } from 'react'
import { Paperclip, Loader2 } from 'lucide-react'
import { useAttachmentsStore } from '../../stores/attachmentsStore.ts'
import type { AttachmentMeta } from '../../api/attachments.ts'
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { DropZone } from "./components/DropZone.tsx";
import { AttachmentItem } from "./components/AttachmentItem.tsx";
import type { EntityType } from '@shared/types/enums.ts'


interface AttachmentsProps {
    entity: EntityType
    entityId: number
    meta?: AttachmentMeta
}

export function Attachments({ entity, entityId, meta }: AttachmentsProps) {
    const { attachments, loading, error, fetchAttachments, uploadAttachment, deleteAttachment } = useAttachmentsStore()
    const { currentTeamspaceId } = useTeamspacesStore()
    const [deletingId, setDeletingId] = useState<number | null>(null)
    const [uploading, setUploading] = useState(false)

    useEffect(() => {
        if (!currentTeamspaceId) return
        void fetchAttachments(currentTeamspaceId, entity, entityId, meta)
    }, [currentTeamspaceId, entity, entityId])

    const handleFiles = async (files: File[]) => {
        if (!currentTeamspaceId) return
        setUploading(true)
        for (const file of files) {
            await uploadAttachment(currentTeamspaceId, entity, entityId, file, meta)
        }
        setUploading(false)
    }

    const handleDelete = async (attachmentId: number) => {
        if (!currentTeamspaceId) return
        setDeletingId(attachmentId)
        await deleteAttachment(currentTeamspaceId, entity, entityId, attachmentId, meta)
        setDeletingId(null)
    }

    return (
        <div className="twg-attachments">

            <div className="twg-attachments-header">
                <span className="twg-attachments-title">
                    <Paperclip size={14} />
                    Attachments
                    {attachments.length > 0 && (
                        <span className="twg-attachments-count">{attachments.length}</span>
                    )}
                </span>
            </div>

            <DropZone onFiles={handleFiles} uploading={uploading} />

            {error && (
                <div className="twg-attachments-error">{error}</div>
            )}

            {loading && attachments.length === 0 ? (
                <div className="twg-comments-empty">
                    <Loader2 size={14} style={{ animation: 'twg-spin 0.8s linear infinite' }} />
                    <span>Loading...</span>
                </div>
            ) : attachments.length === 0 ? (
                <div className="twg-comments-empty">
                    <Paperclip size={14} />
                    <span>No attachments yet</span>
                </div>
            ) : (
                <div className="twg-attachments-list">
                    {attachments.map(a => (
                        <AttachmentItem
                            key={a.id}
                            attachment={a}
                            onDelete={handleDelete}
                            deleting={deletingId === a.id}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
