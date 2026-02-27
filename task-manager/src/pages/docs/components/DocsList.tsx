import type {Doc} from "../../../types/doc";
import {DocCard} from "./DocCard";
import {FileText, Plus} from "lucide-react";
import type {ViewModeEnum} from "../../../types/enums.ts";
import type {FC} from "react";

interface Props {
    docs: Doc[];
    viewMode: ViewModeEnum;
    onViewDoc: (doc: Doc) => void;
    onEditDoc: (doc: Doc) => void;
    onDeleteDoc: (doc: Doc) => void;
}

export const DocsList: FC<Props> = ({docs, viewMode, onViewDoc, onEditDoc, onDeleteDoc}) => {
    if (docs.length === 0) {
        return (
            <div className="twg-empty-state">
                <FileText size={48} className="twg-empty-icon"/>
                <h3 className="twg-empty-title">No documents</h3>
                <p className="twg-empty-description">Create your first document to get started</p>
                <button className="twg-btn twg-btn-primary">
                    <Plus size={16}/>
                    Create a document
                </button>
            </div>
        );
    }

    return (
        <div className={`twg-docs-list ${viewMode === "grid" ? "twg-docs-grid" : ""}`}>
            {docs.map((doc) => (
                <DocCard key={doc.id} doc={doc} onView={() => onViewDoc(doc)} onEdit={() => onEditDoc(doc)}
                         onDelete={() => onDeleteDoc(doc)}/>
            ))}
        </div>
    );
}