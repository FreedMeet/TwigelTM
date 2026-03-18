import { type FC } from "react";

import { formatDate } from "../../../utils/formatDate";
import { getProjectProgress, getStatusConfig } from "../../../utils/utilities";
import type { ProjectWithDetails as Project } from "@shared/types/models";
import { useTasksStore } from "src/stores/tasksStore";

interface DashboardProgressProps {
    projects: Project[];
}

export const DashboardProgress: FC<DashboardProgressProps> = ({ projects }) => {

    const tasksByProject = useTasksStore(state => state.tasksByProject)

    return (
        <div className="twg-progress-section">
            <h2 className="twg-section-title">Progress</h2>
            <div className="twg-progress-grid">
                {projects.map(project => {
                    const projectTasks = tasksByProject[project.id] ?? []
                    const total = projectTasks.length
                    const done = projectTasks.filter(t => t.status === 'done').length
                    const progress = total > 0 ? Math.round((done / total) * 100) : 0

                    return (
                        <div key={project.id} className="twg-progress-card">
                            <div className="twg-progress-header">
                                <h3 className="twg-progress-title">{project.name}</h3>
                                <span className="twg-progress-percentage">{progress}%</span>
                            </div>
                            <div className="twg-progress-bar">
                                <div
                                    className={`twg-progress-fill ${progress === 100 ? "twg-progress-fill-completed" : ""}`}
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <div className="twg-progress-meta">
                                <span className={`twg-progress-status ${getStatusConfig(project.status).color}`}>
                                    {getStatusConfig(project.status).label}
                                </span>
                                <span className="twg-progress-deadline">
                                    {formatDate(project.endDate)}
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};
