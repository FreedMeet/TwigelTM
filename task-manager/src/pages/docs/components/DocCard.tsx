import {Eye, Trash2, User, Calendar, Tag} from "lucide-react";
import type {FC} from "react";
import {getDocStatusConfig, getDocTypeConfig} from "src/utils/utilities";
import type {DocCompactDto} from "@shared/schemas/response.schemas.ts";

interface Props {
    doc: DocCompactDto;
    onView: () => void;
    onDelete: () => void;
}

const formatDate = (date: Date | string) => new Date(date).toLocaleDateString();

export const DocCard: FC<Props> = ({doc, onView, onDelete}) => {
    return (
        <div className="twg-doc-card">
            <div className="twg-doc-card-header">
            </div>

            <div className="twg-doc-card-content">
                <h3 className="twg-doc-title">{doc.title}</h3>

                <p className="twg-doc-preview">{doc.content.substring(0, 100)}...</p>

                <div className="twg-doc-meta">
                    <div className="twg-doc-author">
                        <User size={12}/>
                        <span>{doc.author.username}</span>
                    </div>
                    <div className="twg-doc-date">
                        <Calendar size={12}/>
                        <span>{formatDate(doc.updatedAt)}</span>
                    </div>
                </div>

                <div className="twg-doc-stats">
                    <span className="twg-doc-word-count">{doc.wordCount} words</span>
                    <span className="twg-doc-read-time">{doc.readTime} min</span>
                </div>

                <div className="twg-doc-tags">
                    {doc.tags.map((tag) => (
                        <span key={tag.tag.name} className="twg-doc-tag">
                            <Tag size={10}/>
                            {tag.tag.name}
                        </span>
                    ))}
                </div>

                <div className="twg-doc-status">
                    <span className={`twg-doc-status-badge ${getDocStatusConfig(doc.status).color}`}>
                        {getDocStatusConfig(doc.status).label}
                    </span>
                    <span className={`twg-doc-status-badge ${getDocTypeConfig(doc.type).color}`}>
                        {getDocTypeConfig(doc.type).label}
                    </span>

                </div>

                <div className="twg-doc-card-actions">
                    <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onView}>
                        <Eye size={14}/>
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onDelete}>
                        <Trash2 size={14}/>
                    </button>
                </div>

            </div>
        </div>
    );
}
