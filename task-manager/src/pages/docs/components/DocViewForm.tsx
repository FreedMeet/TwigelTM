import type {Doc} from "../../../types/doc";
import {type FC} from "react";
import MDEditor from '@uiw/react-md-editor';
import {ReadOnlyField} from "../../../components/FieldWrapper.tsx";
import {getDocStatusConfig, getDocTypeConfig} from "../../../utils/utilities.tsx";
import type {Comment} from "../../../types/comment";
import {CommentsSection} from "../../../components/CommentSection.tsx";
import {Attachments} from "../../../components/Attachments/Attachments.tsx";
import type {Theme} from "../../../contexts/Theme/theme.utils.ts";

interface DocViewerProps {
    doc: Doc;
    comments?: Comment[];
    theme: Theme
}

export const DocViewForm: FC<DocViewerProps> = ({doc, comments, theme}) => {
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
                <ReadOnlyField label="Status" value={getDocStatusConfig(doc.status).label || '—'}
                               className={getDocStatusConfig(doc.status).color} icon="activity"/>

                <ReadOnlyField label="Type" value={getDocTypeConfig(doc.type).label || '—'}
                               className={getDocTypeConfig(doc.type).color} icon="file-type"/>
            </div>

            <Attachments entity="docs" entityId={doc.id} />

            {comments && (
                <CommentsSection
                    entity="docs"
                    entityId={doc.id}
                />
            )}

            <ReadOnlyField
                label="Content"
                value={
                    <div className="twg-doc-viewer-body" data-color-mode={theme}>
                        <MDEditor.Markdown source={doc.content}/>
                    </div>
                }
                className="whitespace-pre-wrap"
                icon="file-text"
            />
        </div>
    );
};