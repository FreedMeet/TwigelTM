import type {FC} from 'react';
import {Calendar, User, Users, Clock, GitBranch, MessageSquare, Paperclip, Tag} from 'lucide-react';
import {formatMinutes, getPriorityConfig, getStatusIcon, isOverdue} from "../utils/utilities.tsx";
import type { Task } from "../types/task.ts";

interface Props {
    key: number;
    task: Task;
    formatDate: (d: string) => string;
    onViewTask: (task: Task) => void;
}

export const CompactTaskCard: FC<Props> = ({key, task, formatDate, onViewTask}) => {
    const priorityCfg = getPriorityConfig(task.priority);
    const subtasksDone = task.subtasks?.filter(s => s.status === 'done').length ?? 0;
    const subtasksTotal = task.subtasks?.length ?? 0;
    const hasSubtasks = subtasksTotal > 0;

    return (
        <div
            key={key}
            className="twg-compact-task-card"
            onClick={() => onViewTask(task)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onViewTask(task)}
        >
            {/* Left: status icon */}
            <div
                className="twg-compact-task-status"
                onClick={e => e.stopPropagation()}
            >
                {getStatusIcon(task.status)}
            </div>

            {/* Main content */}
            <div style={{flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4}}>

                {/* Title row */}
                <div style={{display: 'flex', alignItems: 'center', gap: 6, minWidth: 0}}>
                    <span
                        className={`twg-compact-task-title ${task.status === 'done' ? 'completed' : ''}`}
                    >
                        {task.name}
                    </span>
                    <span className={`twg-task-priority ${priorityCfg.color}`} style={{flexShrink: 0}}>
                        {priorityCfg.label}
                    </span>
                </div>

                {/* Meta row */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                    fontSize: 'var(--twg-font-size-xs)',
                    color: 'var(--twg-text-secondary)',
                }}>
                    {/* Assignees */}
                    {task.assignees?.length > 0 && (
                        <div style={{display: 'flex', alignItems: 'center', gap: 3}}>
                            {task.assignees.length === 1 ? (
                                <><User size={11}/><span>{task.assignees[0].username}</span></>
                            ) : (
                                <><Users size={11}/><span>{task.assignees.length}</span></>
                            )}
                        </div>
                    )}

                    {/* Due date */}
                    {task.dueDate && (
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: 3,
                            color: isOverdue(task.dueDate) ? '#ef4444' : 'var(--twg-text-secondary)',
                        }}>
                            <Calendar size={11}/>
                            <span>{formatDate(task.dueDate.toString())}</span>
                        </div>
                    )}

                    {/* Estimated / actual time */}
                    {task.estimatedTime && (
                        <div style={{display: 'flex', alignItems: 'center', gap: 3}}>
                            <Clock size={11}/>
                            <span>
                                {formatMinutes(task.estimatedTime)}
                                {task.actualTime ? ` / ${formatMinutes(task.actualTime)}` : ''}
                            </span>
                        </div>
                    )}

                    {/* Subtasks progress */}
                    {hasSubtasks && (
                        <div style={{display: 'flex', alignItems: 'center', gap: 5}}>
                            <span style={{color: 'var(--twg-text-tertiary)'}}>
                                {subtasksDone}/{subtasksTotal}
                            </span>
                            <div style={{
                                width: 36, height: 3,
                                borderRadius: 999,
                                background: 'var(--twg-border)',
                                overflow: 'hidden',
                            }}>
                                <div style={{
                                    height: '100%',
                                    width: `${(subtasksDone / subtasksTotal) * 100}%`,
                                    background: subtasksDone === subtasksTotal
                                        ? 'var(--twg-green)'
                                        : 'var(--twg-blue)',
                                    borderRadius: 999,
                                    transition: 'width 0.3s',
                                }}/>
                            </div>
                        </div>
                    )}

                    {/* Dependencies */}
                    {(task.dependencies?.length > 0 || task.dependents?.length > 0) && (
                        <div style={{display: 'flex', alignItems: 'center', gap: 3, color: 'var(--twg-text-tertiary)'}}>
                            <GitBranch size={11}/>
                            <span>
                                {[
                                    task.dependencies?.length > 0 && `↑${task.dependencies.length}`,
                                    task.dependents?.length > 0 && `↓${task.dependents.length}`,
                                ].filter(Boolean).join(' ')}
                            </span>
                        </div>
                    )}

                    {/* Comments */}
                    {(task._count?.comments ?? 0) > 0 && (
                        <div style={{display: 'flex', alignItems: 'center', gap: 3}}>
                            <MessageSquare size={11}/>
                            <span>{task._count!.comments}</span>
                        </div>
                    )}

                    {/* Attachments */}
                    {(task._count?.attachments ?? 0) > 0 && (
                        <div style={{display: 'flex', alignItems: 'center', gap: 3}}>
                            <Paperclip size={11}/>
                            <span>{task._count!.attachments}</span>
                        </div>
                    )}

                    {/* Tags */}
                    {task.tags?.length > 0 && (
                        <div style={{display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap'}}>
                            {task.tags.map(t => (
                                <span key={t.tag.id} className="twg-task-tag" style={{fontSize: 10, padding: '1px 5px'}}>
                                    <Tag size={9}/>{t.tag.name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};