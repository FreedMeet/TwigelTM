import { type FC } from "react";
import MDEditor from '@uiw/react-md-editor';
import { MDEditorField } from "../../../components/CustomMDEditor.tsx";
import { ReadOnlyField, InlineEditField } from "../../../components/FieldWrapper.tsx";
import { getDocStatusConfig, getDocTypeConfig } from "../../../utils/utilities.tsx";
import { CommentsSection } from "../../../components/CommentSection.tsx";
import { Attachments } from "../../../components/Attachments/Attachments.tsx";
import type { Theme } from "../../../contexts/Theme/theme.utils.ts";
import { useTeamspacesStore } from "../../../stores/teamspacesStore.ts";
import { useDocsStore } from "../../../stores/docsStore.ts";
import type { DocStatus, DocType } from "@shared/types/enums.ts";
import type { UpdateDocDto } from "@shared/schemas/doc.schemas.ts";
import type {DocCompactDto} from "@shared/schemas/response.schemas.ts";

interface DocViewerProps {
    doc: DocCompactDto;
    theme: Theme
    onSuccess?: (updated: DocCompactDto) => void;
}

const STATUS_OPTIONS: DocStatus[] = ['draft', 'published', 'archived'];
const TYPE_OPTIONS: DocType[] = ['page', 'document', 'note'];

export const DocViewForm: FC<DocViewerProps> = ({ doc, theme, onSuccess }) => {

    const { currentTeamspaceId } = useTeamspacesStore()

    const { updateDoc } = useDocsStore()

    const handleSave = async (patch: Partial<UpdateDocDto>) => {
        if (!currentTeamspaceId) return;
        const updated = await updateDoc(currentTeamspaceId, doc.id, patch);
        if (updated) onSuccess?.(updated);
    };

    const statusOptions = STATUS_OPTIONS.map((s) => ({
        value: s,
        label: getDocStatusConfig(s).label,
    }));

    const typeOptions = TYPE_OPTIONS.map((t) => ({
        value: t,
        label: getDocTypeConfig(t).label,
    }));
    return (
        <div className="twg-doc-viewer">
            <div className="twg-form-row twg-gap-4">

                <ReadOnlyField
                    label="Tags"
                    icon="tags"
                    value={
                        doc.tags?.length
                            ? <div className="twg-doc-tags">
                                {doc.tags.map((t) => (
                                    <span key={t.tag.name} className="twg-doc-tag">{t.tag.name}</span>
                                ))}
                            </div>
                            : '—'
                    }
                />

                <ReadOnlyField
                    label="Author"
                    value={doc.author.username || '—'}
                    icon="user-pen"
                />
            </div>

            <div className="twg-form-row twg-gap-4">
                <InlineEditField
                    label="Status"
                    value={doc.status}
                    displayValue={
                        <span className={`${getDocStatusConfig(doc.status).color} twg-readonly-value`}>
                            {getDocStatusConfig(doc.status).label}
                        </span>
                    }
                    icon="activity"
                    type="select"
                    options={statusOptions}
                    onSave={(val) => handleSave({ status: val as DocStatus })}
                />

                <InlineEditField
                    label="Type"
                    value={doc.type}
                    displayValue={
                        <span className={`${getDocTypeConfig(doc.type).color} twg-readonly-value`}>
                            {getDocTypeConfig(doc.type).label}
                        </span>
                    }
                    icon="file-type"
                    type="select"
                    options={typeOptions}
                    onSave={(val) => handleSave({ type: val as DocType })}
                />
            </div>

            <Attachments entity="doc" entityId={doc.id} />

            <CommentsSection entity="doc" entityId={doc.id} />

            <MDEditorField
                label="Content"
                icon="file-text"
                className="whitespace-pre-wrap"
                value={doc.content}
                displayValue={
                    <div className="twg-doc-viewer-body" data-color-mode={theme}>
                        <MDEditor.Markdown source={doc.content} />
                    </div>
                }
                onSave={(val) => handleSave({ content: String(val) || undefined })}
            />
        </div>
    );
};
