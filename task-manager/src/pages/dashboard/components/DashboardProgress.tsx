import {formatDate} from "../../../utils/formatDate.ts";
import type {FC} from "react";
import type {Project} from "../../../types/project.ts";

export const DashboardProgress: FC<{projects: Project[]}> = ({projects}) => {
    return (
        <div className="twg-progress-section">
            <h2 className="twg-section-title">Progress</h2>
            <div className="twg-progress-grid">
                {projects.map(project => (
                    <div key={project.id} className="twg-progress-card">
                        <div className="twg-progress-header">
                            <h3 className="twg-progress-title">{project.name}</h3>
                            <span className="twg-progress-percentage">{project.progress}%</span>
                        </div>
                        <div className="twg-progress-bar">
                            <div
                                className={`twg-progress-fill ${project.progress === 100 ? 'twg-progress-fill-completed' : ''}`}
                                style={{width: `${project.progress}%`}}/>
                        </div>
                        <div className="twg-progress-meta">
                                <span
                                    className={`twg-progress-status ${project.status === 'done' ? 'twg-progress-status-completed' : ''}`}>
                                    {project.status}
                                </span>
                            <span className="twg-progress-deadline">{formatDate(project.endDate)}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}