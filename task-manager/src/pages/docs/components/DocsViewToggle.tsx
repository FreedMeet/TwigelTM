import { Folder, FileText } from "lucide-react";

interface Props {
    viewMode: "grid" | "list";
    onChange: (mode: "grid" | "list") => void;
}

export default function DocsViewToggle({ viewMode, onChange }: Props) {
    return (
        <div className="twg-view-toggle">
            <button
                className={`twg-btn twg-btn-ghost twg-btn-sm ${viewMode === "grid" ? "active" : ""}`}
                onClick={() => onChange("grid")}
            >
                <Folder size={16} />
            </button>
            <button
                className={`twg-btn twg-btn-ghost twg-btn-sm ${viewMode === "list" ? "active" : ""}`}
                onClick={() => onChange("list")}
            >
                <FileText size={16} />
            </button>
        </div>
    );
}