import {useState} from "react"
import type {FC} from "react"
import type {Task} from "../../../types/task.ts"
import {MoreHorizontal, Share2, Star} from "lucide-react"
import {ReadOnlyField} from "../../../components/FieldWrapper.tsx"
import {getPriorityConfig, getStatusConfig, isOverdue} from "../../../utils/utilities.tsx"
import {formatDate} from "../../../utils/formatDate.ts";
import {ProjectTask} from "../../projects/components/ProjectTask.tsx";
import {CommentsSection} from "../../../components/CommentSection.tsx";
import type {Comment} from "../../../types/comment.ts";
import {Attachments} from "../../../components/Attachments/Attachments.tsx";


type Props = {
    task: Task
    projectName?: string
    comments?: Comment[]
}

export const TaskDetail: FC<Props> = ({task, projectName, comments}) => {
    const [isFavorite, setIsFavorite] = useState(false)

    return (
        <div className="twg-project-form">
            <div className="twg-task-detail-header">
                <div className="twg-task-detail-title-section">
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
                    <button className="twg-btn twg-btn-ghost twg-btn-sm"><Share2 size={16}/></button>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm"><MoreHorizontal size={16}/></button>
                </div>
            </div>

            <div className="twg-form-section">
                <ReadOnlyField
                    label="Description"
                    value={task.description || '—'}
                    className="whitespace-pre-wrap"
                    icon="file-text"
                />
            </div>

            <div className="twg-form-section">
                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Status" value={getStatusConfig(task.status).label || '—'}
                                   className={getStatusConfig(task.status).color} icon="activity"/>

                    <ReadOnlyField label="Priority" value={getPriorityConfig(task.priority).label || '—'}
                                   className={getPriorityConfig(task.priority).color} icon="flag"/>
                </div>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField
                        label="Estimated Date"
                        value={formatDate(task.estimatedTime)} icon="calendar-check"
                        className="twg-date"/>

                    <ReadOnlyField
                        label="Due Date"
                        value={formatDate(task.dueDate)}
                        icon="calendar-x"
                        className={`twg-date twg-due-date ${isOverdue(task.dueDate) ? 'overdue' : ''}`}
                    />
                </div>

                <ReadOnlyField label="Actual Time" value={task.actualTime ? `${task.actualTime}h` : '0h'} icon="timer"/>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Project" value={projectName || '—'} icon="folder-kanban"/>

                    <ReadOnlyField
                        label="Author"
                        value={task.author?.username || '—'}
                        icon="user-pen"
                    />
                </div>


                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField
                        label="Assignees"
                        value={task.assignees?.length
                            ? task.assignees.map(a => a.username).join(', ')
                            : '—'
                        }
                        icon="users"
                    />

                    <ReadOnlyField
                        label="Tags"
                        icon="tags"
                        value={
                            task.tags?.length ?
                                <div className="twg-project-tags">
                                    {task.tags.map((t) => (
                                        <span key={t.tag.name} className="twg-project-tag">{t.tag.name}</span>
                                    ))}
                                </div>
                                : '—'
                        }
                    />
                </div>

                <ReadOnlyField label="Summary AI" icon="sparkles" value={
                    <div className="twg-task-detail-property-value">
                        {task.summary || <span className="twg-task-detail-empty">Empty</span>}
                    </div>
                }/>

                {task.parentTask && (
                    <ReadOnlyField
                        label="Parent Task"
                        value={
                            <ProjectTask
                                task={task}
                                formatDate={formatDate}
                                onViewTask={(task: Task) => console.log(task.name)}
                                onEditTask={(task: Task) => console.log("Not implemented.", task.name)}
                                onDeleteTask={(task: Task) => console.log("Not implemented.", task.name)}
                            />
                        }
                        icon='corner-right-up'
                    />
                )}

                {task.subtasks?.length > 0 && (
                    <ReadOnlyField
                        label="Subtasks"
                        icon="list-tree"
                        value={task.subtasks.map(s => (
                            <div className="twg-mb-2">
                                <ProjectTask
                                    key={s.id}
                                    task={s}
                                    formatDate={formatDate}
                                    onViewTask={(task: Task) => console.log(task.name)}
                                    onEditTask={(task: Task) => console.log("Not implemented.", task.name)}
                                    onDeleteTask={(task: Task) => console.log("Not implemented.", task.name)}
                                />
                            </div>
                        ))}
                    />
                )}

                <Attachments entity="tasks" entityId={task.id} meta={{ projectId: task.projectId }} />

                {comments && (
                    <CommentsSection
                        entity="tasks"
                        entityId={task.id}
                        meta={{ projectId: task.projectId }}
                    />
                )}
            </div>
        </div>
    )
}