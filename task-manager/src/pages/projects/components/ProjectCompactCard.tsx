import { Calendar, CheckSquare, Eye, Trash2, Users } from "lucide-react";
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

export default function ProjectCardCompact({ project, onView, onDelete }: Props) {
  const { currentTeamspaceId } = useTeamspacesStore()
  const { fetchTasks, tasks } = useTasksStore()

  useEffect(() => {
    if (!currentTeamspaceId) return
    void fetchTasks(currentTeamspaceId, project.id)
  }, [fetchTasks, currentTeamspaceId])

  const doneTasks = useMemo(() => {
    return filterAndSortItems(tasks, taskConfig, { status: "done" })
  }, [tasks])

  const statusCfg = getStatusConfig(project.status)
  const priorityCfg = getPriorityConfig(project.priority)
  const progress = getProjectProgress(project._count.tasks, doneTasks.length)

  return (
    <div className="twg-project-card-compact" onClick={onView} role="button" tabIndex={0}>

      <span className="twg-project-card-compact-name">{project.name}</span>

      <span className={`twg-project-card-compact-badge ${statusCfg.color}`}>
        {statusCfg.label}
      </span>

      <span className={`twg-project-card-compact-badge ${priorityCfg.color}`}>
        {priorityCfg.label}
      </span>

      <span className="twg-project-card-compact-meta-item">
        <CheckSquare size={12} />
        {doneTasks.length}/{project._count.tasks}
      </span>

      <span className="twg-project-card-compact-meta-item">
        <Users size={12} />
        {project.members.length}
      </span>

      {project.endDate && (
        <span className={`twg-project-card-compact-meta-item ${isOverdue(project.endDate) ? 'overdue' : ''}`}>
          <Calendar size={12} />
          {formatDate(project.endDate)}
        </span>
      )}

      {project.tags.length > 0 && (
        <div className="twg-project-card-compact-tags">
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag.tag.id} className="twg-project-tag">
              {tag.tag.name}
            </span>
          ))}
          {project.tags.length > 2 && (
            <span className="twg-project-tag-more">+{project.tags.length - 2}</span>
          )}
        </div>
      )}

      <div className="twg-project-card-compact-spacer" />

      <div className="twg-project-card-compact-actions" onClick={(e) => e.stopPropagation()}>
        <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onView} aria-label="View project">
          <Eye size={13} />
        </button>
        <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onDelete} aria-label="Delete project">
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
