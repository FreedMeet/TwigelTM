import {type FC, useState} from "react";
import type {Task} from "../../../types/task.ts";
import {
    Calendar,
    Circle,
    Clock, FileText,
    MoreHorizontal,
    Share2,
    Star,
    Tag,
    User, Wand2
} from "lucide-react";
import {getPriorityColor, getStatusColor, getStatusIcon} from "../../../utils/utilities.tsx";

type Props = {
    task: Task
    projectName?: string
}

export const TaskDetail: FC<Props> = ({task, projectName}) => {
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <div className="twg-task-detail">
            {/* Header */}
            <div className="twg-task-detail-header">
                <div className="twg-task-detail-title-section">
                    <div className="twg-task-detail-icon">
                        {getStatusIcon(task.status)}
                    </div>
                    <div className="twg-task-detail-title">
                        <h1 className="twg-task-detail-title-text">{task.name}</h1>
                        <div className="twg-task-detail-meta">
                            <span className="twg-task-detail-id">#{task.id}</span>
                            <span className="twg-task-detail-date">
                  Created {new Date(task.createdAt).toLocaleDateString()}
                </span>
                        </div>
                    </div>
                </div>

                <div className="twg-task-detail-actions">
                    <button
                        className="twg-btn twg-btn-ghost twg-btn-sm"
                        onClick={() => setIsFavorite(!isFavorite)}
                    >
                        <Star size={16} className={isFavorite ? 'text-yellow-500 fill-current' : ''}/>
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        <Share2 size={16}/>
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        <MoreHorizontal size={16}/>
                    </button>
                </div>
            </div>

            <div className="twg-task-detail-description twg-mt-4 twg-mb-4">
                {task.description ? (
                    <div className="twg-task-detail-description-content">
                        {task.description.split('\n').map((line, index) => (
                            <p key={index} className="twg-task-detail-description-line">
                                {line}
                            </p>
                        ))}
                    </div>
                ) : (
                    <div className="twg-task-detail-description-placeholder">
                        <FileText size={16}/>
                        <span>No description</span>
                    </div>
                )}
            </div>

            <div className="twg-task-detail-content">
                {/* Properties Section */}
                <div className="twg-task-detail-section">
                    <h3 className="twg-task-detail-section-title">Properties</h3>

                    <div className="twg-task-detail-properties">
                        {/* Assignee */}
                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <User size={14}/>
                                Assignee
                            </label>
                            <div className="twg-task-detail-property-value">
                                {task.assignees ? (
                                    <div className="twg-task-detail-assignee">
                                        {task.assignees.map(assignee => (
                                            <span>{assignee.username}</span>
                                        ))}
                                    </div>
                                ) : (
                                    <span className="twg-task-detail-empty">Empty</span>
                                )}
                            </div>
                        </div>

                        {/* Status */}
                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Circle size={14}/>
                                Status
                            </label>
                            <div className="twg-task-detail-property-value">
                                <select
                                    value={task.status}
                                    className={`twg-task-detail-select ${getStatusColor(task.status)}`}
                                >
                                    <option value="not_started">Not started</option>
                                    <option value="in_progress">In progress</option>
                                    <option value="done">Done</option>
                                    <option value="on_hold">On hold</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                        </div>

                        {/* Due Date */}
                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Calendar size={14}/>
                                Due
                            </label>
                            <div className="twg-task-detail-property-value">
                                <input
                                    type="date"
                                    value={task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''}
                                    className="twg-task-detail-input"
                                />
                            </div>
                        </div>

                        {/* Project */}
                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Tag size={14}/>
                                Project
                            </label>
                            <div className="twg-task-detail-property-value">
                                {projectName ? (
                                    <span className="twg-task-detail-project">
                      {projectName}
                    </span>
                                ) : (
                                    <span className="twg-task-detail-empty">Empty</span>
                                )}
                            </div>
                        </div>

                        {/* Priority */}
                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Clock size={14}/>
                                Priority
                            </label>
                            <div className="twg-task-detail-property-value">
                                <select
                                    value={task.priority}
                                    className={`twg-task-detail-select ${getPriorityColor(task.priority)}`}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                    <option value="urgent">Urgent</option>
                                </select>
                            </div>
                        </div>

                        {/* Tags */}
                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Tag size={14}/>
                                Tags
                            </label>
                            <div className="twg-task-detail-property-value">
                                {task.tags && task.tags.length > 0 ? (
                                    <div className="twg-task-detail-tags">
                                        {task.tags.map(tag => (
                                            <span key={tag.tag.id} className="twg-task-detail-tag">
                          {tag.tag.name}
                        </span>
                                        ))}
                                    </div>
                                ) : (
                                    <span className="twg-task-detail-empty">Empty</span>
                                )}
                            </div>
                        </div>

                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Wand2 size={14}/>
                                Summary AI
                            </label>
                            <div className="twg-task-detail-property-value">
                                <span className="twg-task-detail-empty">Empty</span>
                            </div>
                        </div>

                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Clock size={14}/>
                                Estimated Time
                            </label>
                            <div className="twg-task-detail-property-value">
                                {task.estimatedTime ? `${task.estimatedTime}h` : 'Not set'}
                            </div>
                        </div>

                        <div className="twg-task-detail-property">
                            <label className="twg-task-detail-property-label">
                                <Clock size={14}/>
                                Actual Time
                            </label>
                            <div className="twg-task-detail-property-value">
                                {task.actualTime ? `${task.actualTime}h` : '0h'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}