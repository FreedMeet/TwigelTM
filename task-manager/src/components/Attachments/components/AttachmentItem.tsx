import type {Attachment} from "../../../types/attachment.ts";
import {formatDate, getFileColor, getFileIcon} from "../../../utils/utilities.tsx";
import {Download, Loader2, Trash2} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

interface AttachmentItemProps {
    attachment: Attachment
    onDelete: (id: number) => void
    deleting: boolean
}

export const AttachmentItem = ({attachment, onDelete, deleting}: AttachmentItemProps) => {
    const color = getFileColor(attachment.type)
    const isImage = attachment.type.startsWith('image/')
    const fileUrl = `${API_BASE}${attachment.url}`
    const ext = attachment.name.split('.').pop()?.toUpperCase() ?? ''

    return (
        <div className="twg-attachment-item">
            <a
                href={fileUrl}
                target="_blank"
                rel="noreferrer"
                className="twg-attachment-preview"
                title={attachment.name}
            >
                {isImage ? (
                    <img
                        src={fileUrl}
                        alt={attachment.name}
                        className="twg-attachment-thumb"
                        onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none'
                        }}
                    />
                ) : (
                    <span className="twg-attachment-icon" style={{color}}>
                        {getFileIcon(attachment.type)}
                    </span>
                )}
            </a>

            <div className="twg-attachment-info">
                <a
                    href={fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="twg-attachment-name"
                    title={attachment.name}
                >
                    {attachment.name}
                </a>
                <div className="twg-attachment-meta">
                    <span className="twg-attachment-ext" style={{color}}>{ext}</span>
                    <span className="twg-attachment-dot">·</span>
                    <span>{formatDate(attachment.createdAt)}</span>
                </div>
            </div>

            <div className="twg-attachment-actions">
                <a
                    href={fileUrl}
                    download={attachment.name}
                    className="twg-comment-action-btn"
                    title="Download"
                >
                    <Download size={14}/>
                </a>
                <button
                    className="twg-comment-action-btn twg-comment-action-delete"
                    onClick={() => onDelete(attachment.id)}
                    disabled={deleting}
                    title="Delete"
                >
                    {deleting ? <Loader2 size={14} style={{animation: 'twg-spin 0.8s linear infinite'}}/> :
                        <Trash2 size={14}/>}
                </button>
            </div>
        </div>
    )
}