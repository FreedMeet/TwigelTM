import { Home, LayoutGrid, LayoutList } from "lucide-react";
import type { ViewModeEnum } from "src/types/enums";
import type { FC } from 'react'
import { useTeamspacesStore } from "src/stores/teamspacesStore";

type Props = {
    viewMode: ViewModeEnum
    onViewModeChange: (mode: ViewModeEnum) => void;
}

export const DashboardHeader: FC<Props> = ({ viewMode, onViewModeChange }) => {

    const teamspace = useTeamspacesStore(state => state.getCurrentTeamspace())

    return (
        <div className="twg-company-header">
            <div className="twg-company-header-left">
                <h1 className="twg-company-title">
                    <Home size={24} />
                    {teamspace?.name}
                </h1>
                <p className="twg-company-subtitle">
                    Welcome to the central control panel
                </p>
            </div>
            <div className="flex gap-2">
                <button
                    className={`twg-btn ${viewMode === "grid" ? "twg-btn-primary" : ""}`}
                    onClick={() => onViewModeChange("grid")}
                >
                    <LayoutGrid />
                </button>
                <button
                    className={`twg-btn ${viewMode === "list" ? "twg-btn-primary" : ""}`}
                    onClick={() => onViewModeChange("list")}
                >
                    <LayoutList />
                </button>
            </div>
        </div>
    )
}
