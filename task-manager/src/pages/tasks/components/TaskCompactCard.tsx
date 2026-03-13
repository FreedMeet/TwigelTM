import { type FC, useState } from 'react';
import {
  Eye, Trash2, Tag, Calendar,
  User, Users, ChevronDown, ChevronRight,
  GitBranch, Paperclip, MessageSquare, Clock,
} from 'lucide-react';

import type { TaskWithDependencies as Task } from "@shared/types/models.ts";
import { formatMinutes, getPriorityConfig, getStatusIcon, isOverdue } from "../../../utils/utilities.tsx";
import { SubtaskRow } from 'src/pages/projects/components/task-components/subTaskRow.tsx';
import { DependencyBadge } from 'src/pages/projects/components/task-components/dependencyBadge.tsx';

interface Props {
  task: Task;
  formatDate: (d: Date) => string;
  onViewTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
  onStatusToggle?: (task: Task) => void;
  depth?: number;
}

export const ProjectTaskCompact: FC<Props> = ({
  task,
  formatDate,
  onViewTask,
  onDeleteTask,
  onStatusToggle,
  depth = 0,
}) => {
  const [subtasksOpen, setSubtasksOpen] = useState(false);
  const [depsOpen, setDepsOpen] = useState(false);

  const hasSubtasks = task.subtasks?.length > 0;
  const hasDeps = task.dependencies?.length > 0;
  const hasDependents = task.dependents?.length > 0;
  const subtasksDone = hasSubtasks
    ? task.subtasks.filter(s => s.status === 'done').length
    : 0;

  return (
    <div style={{ marginLeft: depth > 0 ? depth * 16 : 0 }}>
      <div className="twg-task-row" onClick={() => onViewTask(task)} role="button" tabIndex={0}>

        {/* Статус */}
        <button
          className="twg-task-row-status"
          onClick={(e) => { e.stopPropagation(); onStatusToggle?.(task); }}
          title="change status"
        >
          {getStatusIcon(task.status)}
        </button>

        {/* Название */}
        <span className={`twg-task-row-name ${task.status === 'done' ? 'completed' : ''}`}>
          {task.parentTask && (
            <span className="twg-task-row-parent">
              <GitBranch size={10} />
              {task.parentTask.name}
              <span style={{ margin: '0 4px', opacity: 0.4 }}>›</span>
            </span>
          )}
          {task.name}
        </span>

        {/* Приоритет */}
        <span className={`twg-task-row-badge ${getPriorityConfig(task.priority).color}`}>
          {getPriorityConfig(task.priority).label}
        </span>

        {/* Ассайни */}
        {task.assignees?.length > 0 && (
          <span className="twg-task-row-meta">
            {task.assignees.length === 1
              ? <><User size={12} />{task.assignees[0].username}</>
              : <><Users size={12} />{task.assignees.length}</>
            }
          </span>
        )}

        {/* Дата */}
        {task.dueDate && (
          <span className={`twg-task-row-meta ${isOverdue(task.dueDate) ? 'overdue' : ''}`}>
            <Calendar size={12} />
            {formatDate(task.dueDate)}
          </span>
        )}

        {/* Время */}
        {task.estimatedTime && (
          <span className="twg-task-row-meta">
            <Clock size={12} />
            {formatMinutes(task.estimatedTime)}
            {task.actualTime ? ` / ${formatMinutes(task.actualTime)}` : ''}
          </span>
        )}

        {/* Подзадачи */}
        {hasSubtasks && (
          <button
            className="twg-task-row-meta twg-task-row-expand"
            onClick={(e) => { e.stopPropagation(); setSubtasksOpen(v => !v); }}
          >
            {subtasksOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
            {subtasksDone}/{task.subtasks.length}
            <div className="twg-task-row-subtask-bar">
              <div
                className="twg-task-row-subtask-fill"
                style={{
                  width: `${(subtasksDone / task.subtasks.length) * 100}%`,
                  background: subtasksDone === task.subtasks.length
                    ? 'var(--twg-green)' : 'var(--twg-blue)',
                }}
              />
            </div>
          </button>
        )}

        {/* Зависимости */}
        {(hasDeps || hasDependents) && (
          <button
            className="twg-task-row-meta twg-task-row-expand"
            onClick={(e) => { e.stopPropagation(); setDepsOpen(v => !v); }}
          >
            {depsOpen ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
            <GitBranch size={11} />
            {hasDeps && task.dependencies.length}
            {hasDeps && hasDependents && '/'}
            {hasDependents && task.dependents.length}
          </button>
        )}

        {/* Счётчики */}
        {(task._count?.comments ?? 0) > 0 && (
          <span className="twg-task-row-meta">
            <MessageSquare size={11} />
            {task._count!.comments}
          </span>
        )}
        {(task._count?.attachments ?? 0) > 0 && (
          <span className="twg-task-row-meta">
            <Paperclip size={11} />
            {task._count!.attachments}
          </span>
        )}

        {/* Теги */}
        {task.tags?.length > 0 && (
          <div className="twg-task-row-tags" onClick={(e) => e.stopPropagation()}>
            {task.tags.slice(0, 2).map(t => (
              <span key={t.tag.id} className="twg-task-tag">
                <Tag size={9} />{t.tag.name}
              </span>
            ))}
            {task.tags.length > 2 && (
              <span className="twg-task-tag">+{task.tags.length - 2}</span>
            )}
          </div>
        )}

        <div className="twg-task-row-spacer" />

        {/* Кнопки */}
        <div className="twg-task-row-actions" onClick={(e) => e.stopPropagation()}>
          <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={() => onViewTask(task)} title="Просмотр">
            <Eye size={13} />
          </button>
          <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={() => onDeleteTask(task)} title="Удалить">
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Подзадачи — раскрывающийся блок под строкой */}
      {subtasksOpen && hasSubtasks && (
        <div className="twg-task-row-subtasks">
          {task.subtasks.map(sub => (
            <SubtaskRow key={sub.id} task={sub} formatDate={formatDate} />
          ))}
        </div>
      )}

      {/* Зависимости — раскрывающийся блок под строкой */}
      {depsOpen && (hasDeps || hasDependents) && (
        <div className="twg-task-row-deps">
          {hasDeps && (
            <div className="twg-task-row-deps-group">
              <span className="twg-task-row-deps-label">Awaiting:</span>
              {task.dependencies.map(dep => (
                <DependencyBadge key={dep.id} name={dep.to.name} status={dep.to.status} direction="blocks-this" />
              ))}
            </div>
          )}
          {hasDependents && (
            <div className="twg-task-row-deps-group">
              <span className="twg-task-row-deps-label">Unlocks:</span>
              {task.dependents.map(dep => (
                <DependencyBadge key={dep.id} name={dep.from.name} status={dep.from.status} direction="this-blocks" />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
