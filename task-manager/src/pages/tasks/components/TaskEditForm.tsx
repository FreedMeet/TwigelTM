import React, {useEffect, useState} from "react"
import type {FC} from "react"
import {EditableField} from "../../../components/FieldWrapper.tsx"
import {useTasksStore} from "../../../stores/tasksStore.ts"
import {useTeamspacesStore} from "../../../stores/teamspacesStore.ts"
import type {UpdateTaskDto} from "../../../api/tasks.ts"
import type {Task} from "../../../types/task.ts"
import type {Priority, Status} from "../../../types/enums.ts"
import {getPriorityConfig, getStatusConfig} from "../../../utils/utilities.tsx"
import {MultiSelect} from "../../../components/MultiSelect.tsx";

type Props = {
    task: Task
    projectId: number
    onCancel: () => void
    onSuccess?: (task: Task) => void
}

export const TaskEditForm: FC<Props> = ({task, projectId, onCancel, onSuccess}) => {
    const STATUS_OPTIONS: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold']
    const PRIORITY_OPTIONS: Priority[] = ['low', 'medium', 'high', 'urgent']

    const {updateTask, loading, tasks, fetchTasks} = useTasksStore()
    const {currentTeamspaceId} = useTeamspacesStore()

    useEffect(() => {
        if (!currentTeamspaceId) return
        void fetchTasks(currentTeamspaceId, projectId)
    }, [currentTeamspaceId, fetchTasks, projectId]);

    const projectMembers = task.project?.members?.map(m => m.user) ?? []

    const [formData, setFormData] = useState({
        name: task.name,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate
            ? new Date(task.dueDate).toISOString().slice(0, 16)
            : '',
        estimatedTime: task.estimatedTime?.toString() || '',
        parentTaskId: task.parentTask?.id ?? null,
        assigneeIds: task.assignees?.map(a => a.id) ?? [],
        tags: task.tags?.map((t) => t.tag.name).join(', ') || '',
    })

    useEffect(() => {
        console.log('formData', formData)
    }, [formData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!currentTeamspaceId) return

        const dto: UpdateTaskDto = {
            name: formData.name,
            description: formData.description || undefined,
            status: formData.status,
            priority: formData.priority,
            dueDate: formData.dueDate
                ? new Date(formData.dueDate).toISOString()
                : undefined,
            estimatedTime: formData.estimatedTime
                ? Number(formData.estimatedTime)
                : undefined,
            parentTaskId: formData.parentTaskId
                ? Number(formData.parentTaskId)
                : undefined,
            assigneeIds: formData.assigneeIds,
        }

        const updated = await updateTask(currentTeamspaceId, projectId, task.id, dto)
        if (updated) {
            onSuccess?.(updated)
            onCancel()
        }
    }

    return (
        <div className="twg-project-form">
            <form id="edit-task-form" onSubmit={handleSubmit}>
                <div className="twg-form-section">

                    <EditableField label="Name *" icon="text">
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData(p => ({...p, name: e.target.value}))}
                            className="twg-form-input"
                            required
                        />
                    </EditableField>

                    <EditableField label="Description" icon="file-text">
                        <textarea
                            value={formData.description}
                            onChange={e => setFormData(p => ({...p, description: e.target.value}))}
                            className="twg-form-textarea"
                            rows={3}
                        />
                    </EditableField>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Status" icon="activity">
                            <select
                                value={formData.status}
                                className={`twg-form-select ${getStatusConfig(formData.status).color}`}
                                onChange={e => setFormData(p => ({...p, status: e.target.value as Status}))}
                            >
                                {STATUS_OPTIONS.map(s => (
                                    <option key={s} value={s}>{getStatusConfig(s).label}</option>
                                ))}
                            </select>
                        </EditableField>

                        <EditableField label="Priority" icon="flag">
                            <select
                                value={formData.priority}
                                className={`twg-form-select ${getPriorityConfig(formData.priority).color}`}
                                onChange={e => setFormData(p => ({...p, priority: e.target.value as Priority}))}
                            >
                                {PRIORITY_OPTIONS.map(p => (
                                    <option key={p} value={p}>{getPriorityConfig(p).label}</option>
                                ))}
                            </select>
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Due Date" icon="calendar-x">
                            <input
                                type="datetime-local"
                                value={formData.dueDate}
                                onChange={e => setFormData(p => ({...p, dueDate: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>

                        <EditableField label="Estimated Time (h)" icon="timer">
                            <input
                                type="number"
                                min={0}
                                value={formData.estimatedTime}
                                onChange={e => setFormData(p => ({...p, estimatedTime: e.target.value}))}
                                className="twg-form-input"
                                placeholder="0"
                            />
                        </EditableField>
                    </div>

                    {tasks.filter(t => t.id !== task.id).length > 0 && (
                        <EditableField label="Parent Task" icon="corner-right-up">
                            <select
                                value={formData.parentTaskId ?? ''}
                                onChange={e => setFormData(p => ({...p, parentTaskId: e.target.value ? Number(e.target.value) : null}))}                                className="twg-form-select"
                            >
                                <option value="">— No parent —</option>
                                {tasks
                                    .filter(t => t.id !== task.id)
                                    .map(t => (
                                        <option key={t.id} value={t.id}>
                                            #{String(t.id)} {t.name}
                                        </option>
                                    ))
                                }
                            </select>
                        </EditableField>
                    )}

                    {projectMembers.length > 0 && (
                        <EditableField label="Assignees" icon="users">
                            <MultiSelect
                                options={projectMembers.map(m => ({id: m.id, label: m.username}))}
                                selected={formData.assigneeIds}
                                onChange={ids => setFormData(p => ({...p, assigneeIds: ids}))}
                            />
                        </EditableField>
                    )}

                    <EditableField label="Tags" icon="tag">
                        <input
                            type="text"
                            value={formData.tags}
                            onChange={(e) => setFormData((p) => ({...p, tags: e.target.value}))}
                            className="twg-form-input"
                            placeholder="tag1, tag2, tag3"
                        />
                    </EditableField>
                </div>

                <div className="twg-modal-actions">
                    <button
                        type="button"
                        className="twg-btn twg-btn-primary"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        form="edit-task-form"
                        className="twg-btn twg-btn-primary"
                        disabled={loading || !formData.name.trim()}
                    >
                        {loading ? 'Saving…' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    )
}