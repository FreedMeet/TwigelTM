import { useEffect, type FC } from "react"
import type { TaskWithDependencies } from "@shared/types/models.ts"
import { ReadOnlyField, InlineEditField } from "../../../components/FieldWrapper.tsx"
import { fromDatetimeLocal, getPriorityConfig, getStatusConfig, isOverdue, toDatetimeLocal } from "../../../utils/utilities.tsx"
import { formatDate } from "../../../utils/formatDate.ts";
import { CommentsSection } from "../../../components/CommentSection.tsx";
import { Attachments } from "../../../components/Attachments/Attachments.tsx";
import { CompactTaskCard } from "../../../components/CompactTaskCard.tsx";
import { AsideTaskDetail } from "./AsideTaskDetail.tsx";
import { useTeamspacesStore } from "../../../stores/teamspacesStore.ts"
import { useTasksStore } from "../../../stores/tasksStore.ts"
import { useProjectsStore } from "../../../stores/projectsStore.ts";
import type { Priority, Status } from "@shared/types/enums.ts";
import type { UpdateTaskDto } from "@shared/schemas/task.schemas.ts";
import { LinkedDocs } from "src/components/LinkedDocs.tsx";
import { useAsideStore } from "src/stores/asideStore.ts";


type Props = {
    task: TaskWithDependencies
    onSuccess?: (updated: TaskWithDependencies) => void
}

const STATUS_OPTIONS: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold'];
const PRIORITY_OPTIONS: Priority[] = ['low', 'medium', 'high', 'urgent']

export const TaskDetail: FC<Props> = ({ task, onSuccess }) => {

    const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId())
    const { fetchProjectById, currentProject } = useProjectsStore()
    const { updateTask, refreshTask } = useTasksStore()
    const { pushAside, replaceAside } = useAsideStore()

    const handleSave = async (patch: Partial<UpdateTaskDto>) => {
        const updated = await updateTask(currentTeamspaceId, task.projectId, task.id, patch);
        if (updated) onSuccess?.(updated);
    };

    const statusOptions = STATUS_OPTIONS.map((s) => ({
        value: s,
        label: getStatusConfig(s).label,
    }));

    const priorityOptions = PRIORITY_OPTIONS.map((p) => ({
        value: p,
        label: getPriorityConfig(p).label,
    }))

    useEffect(() => {
        void fetchProjectById(currentTeamspaceId, task.projectId)
    }, [currentTeamspaceId, task.projectId])

    return (
        <div className="twg-project-form">
            <div className="twg-form-section">
                <InlineEditField
                    label="Description"
                    editAbsolute
                    value={task.description || ''}
                    className="whitespace-pre-wrap"
                    icon="file-text"
                    type="textarea"
                    onSave={(val) => handleSave({ description: String(val) || undefined })}
                />
            </div>

            <div className="twg-form-section">
                <div className="twg-form-row twg-gap-4">
                    <InlineEditField
                        label="Status"
                        value={task.status}
                        displayValue={
                            <span className={`${getStatusConfig(task.status).color} twg-readonly-value`}>
                                {getStatusConfig(task.status).label}
                            </span>
                        }
                        icon="activity"
                        type="select"
                        options={statusOptions}
                        onSave={(val) => handleSave({ status: val as Status })}
                    />

                    <InlineEditField
                        label="Priority"
                        value={task.priority}
                        displayValue={
                            <span className={`${getPriorityConfig(task.priority).color} twg-readonly-value`}>
                                {getPriorityConfig(task.priority).label}
                            </span>
                        }
                        icon="flag"
                        type="select"
                        options={priorityOptions}
                        onSave={(val) => handleSave({ priority: val as Priority })}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">
                    <InlineEditField
                        label="Estimated Time (H)"
                        value={task.estimatedTime || ''}
                        icon="timer"
                        type="number"
                        onSave={(val) => handleSave({ estimatedTime: Number(val) || undefined })}
                    />

                    <InlineEditField
                        label="Due Date"
                        value={toDatetimeLocal(task.dueDate)}
                        displayValue={formatDate(task.dueDate)}
                        icon="calendar-x"
                        className={`twg-date twg-due-date ${isOverdue(task.dueDate) ? 'overdue' : ''}`}
                        type="datetime-local"
                        onSave={(val) => handleSave({ dueDate: fromDatetimeLocal(val) })}
                    />
                </div>

                <ReadOnlyField label="Actual Time" value={task.actualTime ? `${task.actualTime}h` : '0h'} icon="timer" />

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Project" value={currentProject?.name || '—'} icon="folder-kanban" />

                    <ReadOnlyField label="Author" value={task.authorId || '—'} icon="user-pen" />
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
                } />

                {task.parentTask && (
                    <ReadOnlyField
                        label="Parent Task"
                        value={
                            <CompactTaskCard
                                onViewTask={(t) => replaceAside(t.name, <AsideTaskDetail taskId={t.id} projectId={t.projectId} />)}
                                task={task.parentTask}
                                formatDate={formatDate}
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
                            <div key={s.id} className="twg-mb-2">
                                <CompactTaskCard
                                    onViewTask={(t) => replaceAside(t.name, <AsideTaskDetail taskId={t.id} projectId={t.projectId} />)}
                                    task={s}
                                    formatDate={formatDate}
                                />
                            </div>
                        ))}
                    />
                )}

                <LinkedDocs
                    entityType="task"
                    entityId={task.id}
                    docs={task.docs ?? []}
                    onUpdate={() => refreshTask(currentTeamspaceId!, task.projectId, task.id)}
                />


                <Attachments entity="task" entityId={task.id} meta={{ projectId: task.projectId }} />

                <CommentsSection
                    entity="task"
                    entityId={task.id}
                    meta={{ projectId: task.projectId }}
                />
            </div>
        </div>
    )
}
