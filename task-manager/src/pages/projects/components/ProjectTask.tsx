import {type FC, useState} from 'react';
import {
    Eye, Edit, Trash2, Tag, Calendar,
    User, Users, ChevronDown, ChevronRight,
    GitBranch, Paperclip, MessageSquare, Clock,
} from 'lucide-react';

import type {Task} from "../../../types/task";
import {SubtaskRow} from "./task-components/subTaskRow.tsx";
import {DependencyBadge} from "./task-components/dependencyBadge.tsx";
import {formatMinutes, getPriorityConfig, getStatusIcon, isOverdue} from "../../../utils/utilities.tsx";

interface Props {
    task: Task;
    formatDate: (d: string) => string;
    onViewTask: (task: Task) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
    onStatusToggle?: (task: Task) => void;
    depth?: number;
}

export const ProjectTask: FC<Props> = ({
                                           task,
                                           formatDate,
                                           onViewTask,
                                           onEditTask,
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
        <div
            className="twg-task-card"
            style={{marginLeft: depth > 0 ? depth * 16 : 0}}
        >
            {/* Хлебная крошка родительской таски */}
            {task.parentTask && (
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    marginBottom: 6,
                    fontSize: 'var(--twg-font-size-xs)',
                    color: 'var(--twg-text-tertiary)',
                }}>
                    <GitBranch size={10}/>
                    <span>подзадача: {task.parentTask.name}</span>
                </div>
            )}

            <div className="twg-task-card-header">
                {/* Статус */}
                <button
                    className="twg-task-status-toggle"
                    onClick={() => onStatusToggle?.(task)}
                    title="Изменить статус"
                >
                    {getStatusIcon(task.status)}
                </button>

                <div className="twg-task-card-content">

                    {/* Заголовок + действия */}
                    <div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16}}>
                        <h3
                            className={`twg-task-title ${task.status === 'done' ? 'completed' : ''}`}
                            style={{margin: 0, flex: 1}}
                        >
                            {task.name}
                        </h3>
                        <div className="twg-task-actions">
                            <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={() => onViewTask(task)}
                                    title="Просмотр">
                                <Eye size={14}/>
                            </button>
                            <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={() => onEditTask(task)}
                                    title="Редактировать">
                                <Edit size={14}/>
                            </button>
                            <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={() => onDeleteTask(task)}
                                    title="Удалить">
                                <Trash2 size={14}/>
                            </button>
                        </div>
                    </div>

                    {/* Описание */}
                    {task.description && (
                        <p className="twg-task-description">{task.description}</p>
                    )}

                    {/* Мета */}
                    <div className="twg-task-meta">

                        {/* Исполнители */}
                        {task.assignees?.length > 0 && (
                            task.assignees.length === 1 ? (
                                <div className="twg-task-assignee">
                                    <User size={12}/>
                                    <span>{task.assignees[0].username}</span>
                                </div>
                            ) : (
                                <div className="twg-task-assignee"
                                     title={task.assignees.map(a => a.username).join(', ')}>
                                    <Users size={12}/>
                                    <span>{task.assignees.length} исполнителя</span>
                                </div>
                            )
                        )}

                        {/* Дата */}
                        {task.dueDate && (
                            <div className={`twg-task-due-date ${isOverdue(task.dueDate) ? 'overdue' : ''}`}>
                                <Calendar size={12}/>
                                <span>{formatDate(task.dueDate.toString())}</span>
                            </div>
                        )}

                        {/* Приоритет */}
                        <span className={`twg-task-priority ${getPriorityConfig(task.priority).color}`}>
                                {getPriorityConfig(task.priority).label}
                        </span>

                        {/* Время */}
                        {task.estimatedTime && (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4,
                                fontSize: 'var(--twg-font-size-xs)',
                                color: 'var(--twg-text-secondary)'
                            }}>
                                <Clock size={12}/>
                                <span title="Оценка / факт">
                                    {formatMinutes(task.estimatedTime)}
                                    {task.actualTime ? ` / ${formatMinutes(task.actualTime)}` : ''}
                                </span>
                            </div>
                        )}

                        {/* Счётчики */}
                        {(task._count?.comments ?? 0) > 0 && (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 3,
                                fontSize: 'var(--twg-font-size-xs)',
                                color: 'var(--twg-text-secondary)'
                            }}>
                                <MessageSquare size={11}/>
                                <span>{task._count!.comments}</span>
                            </div>
                        )}
                        {(task._count?.attachments ?? 0) > 0 && (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 3,
                                fontSize: 'var(--twg-font-size-xs)',
                                color: 'var(--twg-text-secondary)'
                            }}>
                                <Paperclip size={11}/>
                                <span>{task._count!.attachments}</span>
                            </div>
                        )}
                    </div>

                    {/* Теги */}
                    {task.tags?.length > 0 && (
                        <div className="twg-task-tags" style={{marginTop: 6}}>
                            {task.tags.map(t => (
                                <span key={t.tag.id} className="twg-task-tag">
                                    <Tag size={10}/>{t.tag.name}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Подзадачи */}
                    {hasSubtasks && (
                        <div style={{marginTop: 8}}>
                            <button
                                className="twg-btn twg-btn-ghost twg-btn-sm"
                                style={{padding: '2px 6px', gap: 4}}
                                onClick={() => setSubtasksOpen(v => !v)}
                            >
                                {subtasksOpen ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}
                                <span style={{fontSize: 'var(--twg-font-size-xs)'}}>
                                    Подзадачи ({subtasksDone}/{task.subtasks.length})
                                </span>
                                <div style={{
                                    width: 48, height: 4,
                                    borderRadius: 999,
                                    background: 'var(--twg-border)',
                                    overflow: 'hidden',
                                    marginLeft: 4,
                                }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${(subtasksDone / task.subtasks.length) * 100}%`,
                                        background: subtasksDone === task.subtasks.length
                                            ? 'var(--twg-green)'
                                            : 'var(--twg-blue)',
                                        borderRadius: 999,
                                        transition: 'width 0.3s',
                                    }}/>
                                </div>
                            </button>

                            {subtasksOpen && (
                                <div style={{
                                    marginTop: 6,
                                    borderLeft: '2px solid var(--twg-border)',
                                    paddingLeft: 8,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 2,
                                }}>
                                    {task.subtasks.map(sub => (
                                        <SubtaskRow key={sub.id} task={sub} formatDate={formatDate}/>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Зависимости */}
                    {(hasDeps || hasDependents) && (
                        <div style={{marginTop: 6}}>
                            <button
                                className="twg-btn twg-btn-ghost twg-btn-sm"
                                style={{padding: '2px 6px', gap: 4}}
                                onClick={() => setDepsOpen(v => !v)}
                            >
                                {depsOpen ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}
                                <GitBranch size={12}/>
                                <span style={{fontSize: 'var(--twg-font-size-xs)'}}>
                                    Зависимости
                                    {hasDeps && ` · ожидает ${task.dependencies.length}`}
                                    {hasDependents && ` · блокирует ${task.dependents.length}`}
                                </span>
                            </button>

                            {depsOpen && (
                                <div style={{
                                    marginTop: 6,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 4,
                                    paddingLeft: 8,
                                }}>
                                    {hasDeps && (
                                        <div>
                                            <div style={{
                                                fontSize: 'var(--twg-font-size-xs)',
                                                color: 'var(--twg-text-tertiary)',
                                                marginBottom: 3
                                            }}>
                                                Ожидает завершения:
                                            </div>
                                            {task.dependencies.map(dep => (
                                                <DependencyBadge
                                                    key={dep.id}
                                                    name={dep.from.name}
                                                    status={dep.from.status}
                                                    direction="blocks-this"
                                                />
                                            ))}
                                        </div>
                                    )}

                                    {hasDependents && (
                                        <div>
                                            <div style={{
                                                fontSize: 'var(--twg-font-size-xs)',
                                                color: 'var(--twg-text-tertiary)',
                                                marginBottom: 3
                                            }}>
                                                Разблокирует:
                                            </div>
                                            {task.dependents.map(dep => (
                                                <DependencyBadge
                                                    key={dep.id}
                                                    name={dep.to.name}
                                                    status={dep.to.status}
                                                    direction="this-blocks"
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};