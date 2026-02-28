import { type FC } from "react";

import { formatDate } from "../../../utils/formatDate";
import type { Project } from "../../../types/project";
import {getProjectProgress, getStatusConfig} from "../../../utils/utilities";
import { filterAndSortItems } from "../../../utils/filterAndSort";
import { taskConfig } from "../../../lib/filtersConfigs";

interface DashboardProgressProps {
    projects: Project[];
}

export const DashboardProgress: FC<DashboardProgressProps> = ({ projects }) => {
    return (
        <div className="twg-progress-section">
            <h2 className="twg-section-title">Progress</h2>

            <div className="twg-progress-grid">
                {projects.map(project => {
                    const doneTasks = filterAndSortItems(
                        project.tasks,
                        taskConfig,
                        { status: "done" }
                    );

                    const progress = getProjectProgress(
                        project.tasks.length,
                        doneTasks.length
                    );

                    return (
                        <div key={project.id} className="twg-progress-card">
                            <div className="twg-progress-header">
                                <h3 className="twg-progress-title">
                                    {project.name}
                                </h3>

                                <span className="twg-progress-percentage">
                  {progress}%
                </span>
                            </div>

                            <div className="twg-progress-bar">
                                <div
                                    className={`twg-progress-fill ${
                                        progress === 100
                                            ? "twg-progress-fill-completed"
                                            : ""
                                    }`}
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            <div className="twg-progress-meta">
                <span
                    className={`twg-progress-status ${
                        getStatusConfig(project.status).color
                    }`}
                >
                  {getStatusConfig(project.status).label}
                </span>

                                <span className="twg-progress-deadline">
                  {formatDate(project.endDate)}
                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};