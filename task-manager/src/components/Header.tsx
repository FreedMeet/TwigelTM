import {LayoutGrid, LayoutList, Plus} from "lucide-react";
import type {ViewModeEnum} from "../types/enums.ts";
import type {FC} from "react";

type Props = {
    title: string;
    filteredCount: number;
    totalCount: number;
    viewMode: ViewModeEnum;
    onViewModeChange: (mode: ViewModeEnum) => void;
    onCreateClick: () => void;
}

export const Header: FC<Props> = ({title, filteredCount, totalCount, viewMode, onViewModeChange, onCreateClick}) => {
    return (
        <div className="twg-docs-header">
            <div>
                <h1 className="twg-docs-title">{title}</h1>
                <p className="twg-docs-subtitle">
                    {filteredCount} of {totalCount}
                </p>
            </div>

            <div className="flex gap-2">
                <button
                    className={`twg-btn twg-btn-sm ${viewMode === "grid" ? "twg-btn-primary" : ""}`}
                    onClick={() => onViewModeChange("grid")}
                >
                    <LayoutGrid/>
                </button>
                <button
                    className={`twg-btn twg-btn-sm ${viewMode === "list" ? "twg-btn-primary" : ""}`}
                    onClick={() => onViewModeChange("list")}
                >
                    <LayoutList/>
                </button>

                <button className="twg-btn twg-btn-primary" onClick={onCreateClick}>
                    <Plus />
                </button>
            </div>
        </div>
    )
}