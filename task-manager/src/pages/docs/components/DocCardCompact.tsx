import type { DocWithDetails as Doc } from "@shared/types/models";
import { Eye, Trash2, User, Calendar, Tag, Clock, FileText } from "lucide-react";
import type { FC } from "react";
import { getDocStatusConfig, getDocTypeConfig } from "src/utils/utilities";

interface Props {
  doc: Doc;
  onView: () => void;
  onDelete: () => void;
}

const formatDate = (date: Date) => new Date(date).toLocaleDateString();

export const DocCardCompact: FC<Props> = ({ doc, onView, onDelete }) => {
  return (
    <div className="twg-doc-row" onClick={onView} role="button" tabIndex={0}>

      <span className="twg-doc-row-title">{doc.title}</span>

      <span className={`twg-doc-row-badge ${getDocStatusConfig(doc.status).color}`}>
        {getDocStatusConfig(doc.status).label}
      </span>

      <span className={`twg-doc-row-badge ${getDocTypeConfig(doc.type).color}`}>
        {getDocTypeConfig(doc.type).label}
      </span>

      <span className="twg-doc-row-meta">
        <User size={12} />
        {doc.author.username}
      </span>

      <span className="twg-doc-row-meta">
        <FileText size={12} />
        {doc.wordCount} words
      </span>

      <span className="twg-doc-row-meta">
        <Clock size={12} />
        {doc.readTime} min
      </span>

      {doc.tags.length > 0 && (
        <div className="twg-doc-row-tags">
          {doc.tags.slice(0, 2).map((tag) => (
            <span key={tag.tag.name} className="twg-task-tag">
              <Tag size={9} />{tag.tag.name}
            </span>
          ))}
          {doc.tags.length > 2 && (
            <span className="twg-task-tag">+{doc.tags.length - 2}</span>
          )}
        </div>
      )}

      <div className="twg-doc-row-spacer" />

      <div className="twg-doc-row-actions" onClick={(e) => e.stopPropagation()}>
        <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onView}>
          <Eye size={13} />
        </button>
        <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onDelete}>
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
};
