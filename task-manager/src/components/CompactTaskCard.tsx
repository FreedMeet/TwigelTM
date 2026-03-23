import { Calendar, User, Users, Clock, GitBranch, MessageSquare, Paperclip, Tag } from 'lucide-react';
import { formatMinutes, getPriorityConfig, getStatusIcon, isOverdue } from "../utils/utilities.tsx";
import type { TaskWithDependencies, TaskCompact } from "@shared/types/models.ts";


interface Props<T extends TaskCompact | TaskWithDependencies> {
    task: T;
    formatDate: (d: Date) => string;
    onViewTask?: (task: T) => void;
}

export const CompactTaskCard = <T extends TaskCompact | TaskWithDependencies>(
    { task, formatDate, onViewTask }: Props<T>
) => {
    const priorityCfg = getPriorityConfig(task.priority);

    return (
        <div
            className="twg-compact-task-card"
            onClick={() => onViewTask ? onViewTask(task) : {}}
            role="button"
            tabIndex={0}
            onKeyDown={e => onViewTask ? e.key === 'Enter' && onViewTask(task) : {}}
        >
            <div
                className="twg-compact-task-status"
                onClick={e => e.stopPropagation()}
            >
                {getStatusIcon(task.status)}
            </div>

            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    <span
                        className={`twg-compact-task-title ${task.status === 'done' ? 'completed' : ''}`}
                    >
                        {task.name}
                    </span>
                    <span className={`twg-task-priority ${priorityCfg.color}`} style={{ flexShrink: 0 }}>
                        {priorityCfg.label}
                    </span>
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                    fontSize: 'var(--twg-font-size-xs)',
                    color: 'var(--twg-text-secondary)',
                }}>
                    {task.assignees?.length > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            {task.assignees.length === 1 ? (
                                <><User size={11} /><span>{task.assignees[0].username}</span></>
                            ) : (
                                <><Users size={11} /><span>{task.assignees.length}</span></>
                            )}
                        </div>
                    )}

                    {task.dueDate && (
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 3,
                            color: isOverdue(task.dueDate) ? '#ef4444' : 'var(--twg-text-secondary)',
                        }}>
                            <Calendar size={11} />
                            <span>{formatDate(task.dueDate)}</span>
                        </div>
                    )}

                    {task.estimatedTime && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Clock size={11} />
                            <span>
                                {formatMinutes(task.estimatedTime)}
                                {task.actualTime ? ` / ${formatMinutes(task.actualTime)}` : ''}
                            </span>
                        </div>
                    )}

                    {(task.dependencies?.length > 0 || task.dependents?.length > 0) && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 3, color: 'var(--twg-text-tertiary)' }}>
                            <GitBranch size={11} />
                            <span>
                                {[
                                    task.dependencies?.length > 0 && `↑${task.dependencies.length}`,
                                    task.dependents?.length > 0 && `↓${task.dependents.length}`,
                                ].filter(Boolean).join(' ')}
                            </span>
                        </div>
                    )}

                    {(task._count?.comments ?? 0) > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <MessageSquare size={11} />
                            <span>{task._count!.comments}</span>
                        </div>
                    )}

                    {(task._count?.attachments ?? 0) > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Paperclip size={11} />
                            <span>{task._count!.attachments}</span>
                        </div>
                    )}

                    {task.tags?.length > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                            {task.tags.map(t => (
                                <span key={t.tag.id} className="twg-task-tag" style={{ fontSize: 10, padding: '1px 5px' }}>
                                    <Tag size={9} />{t.tag.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
