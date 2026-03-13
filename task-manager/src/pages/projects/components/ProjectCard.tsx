import { Calendar, Eye, Trash2, Users } from "lucide-react";
import type { ProjectWithDetails as Project } from "@shared/types/models";
import { formatDate, getPriorityConfig, getProjectProgress, getStatusConfig, isOverdue } from "../../../utils/utilities.tsx";
import { useEffect, useMemo } from "react";
import { filterAndSortItems } from "../../../utils/filterAndSort.ts";
import { taskConfig } from "../../../lib/filtersConfigs.ts";
import { useTeamspacesStore } from "src/stores/teamspacesStore.ts";
import { useTasksStore } from "src/stores/tasksStore.ts";

type Props = {
    project: Project;
    onView: () => void;
    onDelete: () => void;
};

export default function ProjectCard({ project, onView, onDelete }: Props) {

    const { currentTeamspaceId } = useTeamspacesStore()
    const { fetchTasks, tasks } = useTasksStore()

    useEffect(() => {
        if (!currentTeamspaceId) return
        void fetchTasks(currentTeamspaceId, project.id)
    }, [fetchTasks, currentTeamspaceId])

    const doneTasks = useMemo(() => {
        return filterAndSortItems(tasks, taskConfig, {
            status: "done"
        })
    }, [tasks])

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
                                style={{ width: `${getProjectProgress(project._count.tasks, doneTasks.length)}%` }}
                            />
                        </div>
                        <span className="twg-progress-text">
                            {getProjectProgress(project._count.tasks, doneTasks.length)}%
                        </span>
                    </div>

                    <div className="twg-project-meta">
                        <div className="twg-project-team">
                            <Users size={12} />
                            <span>{project.members.length} members</span>
                        </div>

                        <div className="twg-project-tasks">
                            <span>{project._count.tasks} tasks</span>
                        </div>

                        {project.endDate && (
                            <div className={`twg-project-due-date ${isOverdue(project.endDate) ? 'overdue' : ''}`}>
                                <Calendar size={12} />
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
                        <Eye size={14} />
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        <Trash2 size={14} onClick={onDelete} aria-label="Delete project" />
                    </button>
                </div>
            </div>
        </div>
    );
}
