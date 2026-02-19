import type {Doc} from "../../../types/doc";
import {type FC, useEffect, useState} from "react";
import {Calendar, Eye, Share2, Tag, User} from "lucide-react";
import MDEditor from '@uiw/react-md-editor';

interface DocViewerProps {
    doc: Doc;
    onIncrementViews: () => void;
    isEdit: boolean;
}

export const DocViewer: FC<DocViewerProps> = ({doc, onIncrementViews, isEdit}) => {

    useEffect(() => {
        onIncrementViews();
    }, [onIncrementViews]);

    const [content, setContent] = useState<string>(doc.content.replace(/\s{2,}/g, '\n'))

    return (
        <div className="twg-doc-viewer">
            <div className="twg-doc-viewer-header">
                <div className="twg-doc-viewer-title-section">
                    <h1 className="twg-doc-viewer-title">{doc.title}</h1>
                    <div className="twg-doc-viewer-meta">
            <span className="twg-doc-viewer-author">
              <User size={14}/>
                {doc.author.username}
            </span>
                        <span className="twg-doc-viewer-date">
              <Calendar size={14}/>
              Обновлено {new Date(doc.updatedAt).toLocaleDateString()}
            </span>
                        <span className="twg-doc-viewer-views">
              <Eye size={14}/>
                            {doc.views} views
            </span>
                    </div>
                </div>

                <div className="twg-doc-viewer-actions">
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        <Share2 size={16}/>
                    </button>
                </div>
            </div>

            <div className="twg-doc-viewer-content">
                <div className="twg-doc-viewer-tags">
                    {doc.tags.map(tag => (
                        <span key={tag.tag.id} className="twg-doc-viewer-tag">
              <Tag size={12}/>
                            {tag.tag.name}
            </span>
                    ))}
                </div>

                <div className="twg-doc-viewer-body" data-color-mode="light">
                    {isEdit ? <MDEditor
                        value={content}
                        onChange={(val) => setContent(val || "")}
                        preview="edit"
                        height={"100%"}
                        className={'twg-editor'}
                    /> : <MDEditor.Markdown source={content}/>}
                </div>
            </div>
        </div>
    );
};