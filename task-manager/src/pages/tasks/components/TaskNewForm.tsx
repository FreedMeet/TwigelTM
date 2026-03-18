import { useState } from "react"
import type { FC } from "react"
import { EditableField } from "../../../components/FieldWrapper.tsx"
import { useTasksStore } from "../../../stores/tasksStore.ts"
import { useTeamspacesStore } from "../../../stores/teamspacesStore.ts"
import { useProjectsStore } from "../../../stores/projectsStore.ts"
import type { TaskWithDependencies as Task } from "@shared/types/models.ts"
import type { Priority, Status } from "@shared/types/enums.ts"
import type { CreateTaskDto } from "@shared/schemas/task.schemas.ts"
import { getPriorityConfig, getStatusConfig } from "src/utils/utilities.tsx"

const STATUS_OPTIONS: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold']
const PRIORITY_OPTIONS: Priority[] = ['low', 'medium', 'high', 'urgent']

type Props = {
    projectId?: number
    onClose?: () => void
    onSuccess?: (task: Task) => void
}

export const TaskNewForm: FC<Props> = ({ projectId, onClose, onSuccess }) => {
    const { createTask, loading, tasksByProject } = useTasksStore()
    const { currentTeamspaceId } = useTeamspacesStore()
    const { projects } = useProjectsStore()

    const [selectedProjectId, setSelectedProjectId] = useState<number | ''>(projectId ?? '')

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        status: 'not_started' as Status,
        priority: 'low' as Priority,
        dueDate: '',
        estimatedTime: '',
        parentTaskId: '',
    })

    const resolvedProjectId = projectId ?? (selectedProjectId !== '' ? selectedProjectId : null)
    const projectTasks = resolvedProjectId ? (tasksByProject[resolvedProjectId] ?? []) : []

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!currentTeamspaceId || !resolvedProjectId) return

        const dto: CreateTaskDto = {
            projectId: resolvedProjectId,
            name: formData.name,
            description: formData.description || undefined,
            status: formData.status,
            priority: formData.priority,
            dueDate: formData.dueDate ? new Date(formData.dueDate).toISOString() : undefined,
            estimatedTime: formData.estimatedTime ? Number(formData.estimatedTime) : undefined,
            parentTaskId: formData.parentTaskId ? Number(formData.parentTaskId) : undefined,
        }

        const created = await createTask(currentTeamspaceId, resolvedProjectId, dto)
        if (created) {
            onSuccess?.(created)
            onClose?.()
        }
    }

    return (
        <div className="twg-project-form">
            <form id="create-task-form" onSubmit={handleSubmit}>
                <div className="twg-form-section">

                    {!projectId && (
                        <EditableField label="Project *" icon="folder">
                            <select
                                value={selectedProjectId}
                                onChange={e => {
                                    setSelectedProjectId(Number(e.target.value))
                                    setFormData(p => ({ ...p, parentTaskId: '' }))
                                }}
                                className="twg-form-select"
                                required
                            >
                                <option value="">— Select project —</option>
                                {projects.map(p => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>
                        </EditableField>
                    )}

                    <EditableField label="Name *" icon="text">
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                            className="twg-form-input"
                            required
                        />
                    </EditableField>

                    <EditableField label="Description" icon="file-text">
                        <textarea
                            value={formData.description}
                            onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                            className="twg-form-textarea"
                            rows={3}
                        />
                    </EditableField>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Status" icon="activity">
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData((p) => ({ ...p, status: e.target.value as Status }))}
                                className={`twg-form-select ${getStatusConfig(formData.status).color}`}
                            >
                                {STATUS_OPTIONS.map(s => (
                                    <option key={s} value={s}>{getStatusConfig(s).label}</option>
                                ))}
                            </select>
                        </EditableField>

                        <EditableField label="Priority" icon="signal">
                            <select
                                value={formData.priority}
                                onChange={(e) => setFormData((p) => ({ ...p, priority: e.target.value as Priority }))}
                                className={`twg-form-select ${getPriorityConfig(formData.priority).color}`}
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
                                onChange={e => setFormData(p => ({ ...p, dueDate: e.target.value }))}
                                className="twg-form-input"
                            />
                        </EditableField>

                        <EditableField label="Estimated Time (h)" icon="timer">
                            <input
                                type="number"
                                min={0}
                                value={formData.estimatedTime}
                                onChange={e => setFormData(p => ({ ...p, estimatedTime: e.target.value }))}
                                className="twg-form-input"
                                placeholder="0"
                            />
                        </EditableField>
                    </div>

                    {projectTasks.length > 0 && (
                        <EditableField label="Parent Task" icon="folder">
                            <select
                                value={formData.parentTaskId}
                                onChange={e => setFormData(p => ({ ...p, parentTaskId: e.target.value }))}
                                className="twg-form-select"
                            >
                                <option value="">— No parent —</option>
                                {projectTasks.map(task => (
                                    <option key={task.id} value={task.id}>
                                        #{task.id} {task.name}
                                    </option>
                                ))}
                            </select>
                        </EditableField>
                    )}

                </div>

                <div className="twg-modal-actions">
                    <button
                        type="button"
                        className="twg-btn twg-btn-secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        form="create-task-form"
                        className="twg-btn twg-btn-primary"
                        disabled={loading || !formData.name.trim() || !resolvedProjectId}
                    >
                        {loading ? 'Creating…' : 'Create Task'}
                    </button>
                </div>
            </form>
        </div>
    )
}
