import {Calendar, Edit, Eye, Trash2, Users} from "lucide-react";
import type {Project} from "../../../types/project.ts";
import {getPriorityConfig, getProjectProgress, getStatusConfig, isOverdue} from "../../../utils/utilities.tsx";
import {useMemo} from "react";
import {filterAndSortItems} from "../../../utils/filterAndSort.ts";
import {taskConfig} from "../../../lib/filtersConfigs.ts";

type Props = {
    project: Project;
    onEdit: () => void;
    onView: () => void;
    onDelete: () => void;
};

export default function ProjectCard({project, onEdit, onView, onDelete}: Props) {
    const formatDate = (date?: Date | string) => {
        if (!date) return null;
        return new Date(date).toLocaleDateString();
    };

    const doneTasks = useMemo(() => {
        return filterAndSortItems(project.tasks, taskConfig, {
            status: "done"
        })
    }, [project.tasks])

    return (
        <div className="twg-project-card">
            <div className="twg-project-card-header">
                <div className="twg-project-card-content">
                    <div className="twg-project-card-title">
                        <h3 className="twg-project-name">{project.name}</h3>
                        <div className="twg-project-badges">
                            <span className={`twg-project-status ${getStatusConfig(project.status).color}`}>
                                {getStatusConfig(project.status).label}
                            </span>
                            <span className={`twg-project-priority ${getPriorityConfig(project.priority).color}`}>
                                {getPriorityConfig(project.priority).label}
                            </span>

                        </div>
                    </div>

                    <p className="twg-project-description">{project.description}</p>

                    <div className="twg-project-progress">
                        <div className="twg-progress-bar">
                            <div
                                className="twg-progress-fill"
                                style={{width: `${getProjectProgress(project.tasks.length, doneTasks.length)}%`}}
                            />
                        </div>
                        <span className="twg-progress-text">
              {getProjectProgress(project.tasks.length, doneTasks.length)}%
            </span>
                    </div>

                    <div className="twg-project-meta">
                        <div className="twg-project-team">
                            <Users size={12}/>
                            <span>{project.members.length} members</span>
                        </div>

                        <div className="twg-project-tasks">
                            <span>{project.tasks.length} tasks</span>
                        </div>

                        {project.endDate && (
                            <div className={`twg-project-due-date ${isOverdue(project.endDate) ? 'overdue' : ''}`}>
                                <Calendar size={12}/>
                                <span>Due {formatDate(project.endDate)}</span>
                            </div>
                        )}

                        {project.tags.length > 0 && (
                            <div className="twg-project-tags">
                                {project.tags.slice(0, 3).map((tag) => (
                                    <span key={tag.tag.id} className="twg-project-tag">
                    {tag.tag.name}
                  </span>
                                ))}
                                {project.tags.length > 3 && (
                                    <span className="twg-project-tag-more">+{project.tags.length - 3}</span>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="twg-project-actions">
                    <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onView} aria-label="View project">
                        <Eye size={14}/>
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onEdit} aria-label="Edit project">
                        <Edit size={14}/>
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        <Trash2 size={14} onClick={onDelete} aria-label="Delete project"/>
                    </button>
                </div>
            </div>
        </div>
    );
}