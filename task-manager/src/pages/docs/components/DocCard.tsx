import {Star, Eye, Edit, Trash2, User, Calendar, Tag, FileText, BookOpen} from "lucide-react";
import type {Doc} from "../../../types/doc";
import type {FC} from "react";

interface Props {
    doc: Doc;
    onView: () => void;
    onEdit: () => void;
}

const getTypeIcon = (type: Doc["type"]) => {
    switch (type) {
        case "page":
        case "note":
            return <FileText size={16}/>;
        case "document":
            return <BookOpen size={16}/>;
        default:
            return <FileText size={16}/>;
    }
};

const getStatusColor = (status: Doc["status"]) => {
    switch (status) {
        case "published":
            return "bg-green-100 text-green-700";
        case "draft":
            return "bg-yellow-100 text-yellow-700";
        case "archived":
            return "bg-gray-100 text-gray-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
};

const formatDate = (date: Date) => new Date(date).toLocaleDateString();

export const DocCard: FC<Props> = ({doc, onView, onEdit}) => {
    return (
        <div className="twg-doc-card">
            <div className="twg-doc-card-header">
                <div className="twg-doc-type-icon">{getTypeIcon(doc.type)}</div>

                <div className="twg-doc-card-actions">
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        <Star
                            size={14}
                            className={doc.isFavorite ? "text-yellow-500 fill-current" : ""}
                        />
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onView}>
                        <Eye size={14}/>
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onEdit}>
                        <Edit size={14}/>
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        <Trash2 size={14}/>
                    </button>
                </div>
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
                    <span className="twg-doc-views">{doc.views} views</span>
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
          <span className={`twg-doc-status-badge ${getStatusColor(doc.status)}`}>
            {doc.status === "published"
                ? "published"
                : doc.status === "draft"
                    ? "draft"
                    : "archived"}
          </span>
                    {doc.isPublic && <span className="twg-doc-public-badge">Public</span>}
                </div>
            </div>
        </div>
    );
}