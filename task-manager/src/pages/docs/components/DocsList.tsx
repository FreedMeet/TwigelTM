import { DocCard } from "./DocCard";
import { FileText } from "lucide-react";
import type { ViewModeEnum } from "../../../types/enums.ts";
import type { FC } from "react";
import type { DocWithDetails as Doc } from "@shared/types/models.ts";
import { DocCardCompact } from "./DocCardCompact.tsx";

interface Props {
    docs: Doc[];
    viewMode: ViewModeEnum;
    onViewDoc: (doc: Doc) => void;
    onDeleteDoc: (doc: Doc) => void;
}

export const DocsList: FC<Props> = ({ docs, viewMode, onViewDoc, onDeleteDoc }) => {
    if (docs.length === 0) {
        return (
            <div className="twg-empty-state">
                <FileText size={48} className="twg-empty-icon" />
                <h3 className="twg-empty-title">No documents</h3>
                <p className="twg-empty-description">Create your first document to get started</p>
            </div>
        );
    }

    return (
        <div className={`twg-docs-list ${viewMode === "grid" ? "twg-docs-grid" : ""}`}>
            {docs.map((doc) => (
                viewMode === "list"
                    ? <DocCardCompact key={doc.id} doc={doc} onView={() => onViewDoc(doc)} onDelete={() => onDeleteDoc(doc)} />
                    : <DocCard key={doc.id} doc={doc} onView={() => onViewDoc(doc)} onDelete={() => onDeleteDoc(doc)} />
            ))}
        </div>
    );
}
