import React, { useState } from 'react';
import { EditableField } from "../../../components/FieldWrapper.tsx";
import { useProjectsStore } from "../../../stores/projectsStore.ts";
import { useTeamspacesStore } from "../../../stores/teamspacesStore.ts";
import { useNotifications } from "../../../layouts/notification/components/NotificationContext.tsx";
import type { Priority, Status } from '@shared/types/enums.ts';
import type { CreateProjectDto } from '@shared/schemas/project.schemas.ts';
import { getPriorityConfig, getStatusConfig } from 'src/utils/utilities.tsx';
import type {ProjectCompactDto} from "@shared/schemas/response.schemas.ts";

const STATUS_OPTIONS: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold']
const PRIORITY_OPTIONS: Priority[] = ['low', 'medium', 'high', 'urgent']

interface CreateProjectFormProps {
    onClose?: () => void;
    onSuccess?: (project: ProjectCompactDto) => void;
}

export const ProjectNewForm: React.FC<CreateProjectFormProps> = ({ onClose, onSuccess }) => {
    const { createProject, loading } = useProjectsStore();
    const { currentTeamspaceId } = useTeamspacesStore();
    const { addNotification } = useNotifications();

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        status: 'not_started' as Status,
        priority: 'low' as Priority,
        startDate: '',
        endDate: '',
        category: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentTeamspaceId) return;

        const dto: CreateProjectDto = {
            name: formData.name,
            teamspaceId: currentTeamspaceId,
            description: formData.description || undefined,
            status: formData.status,
            priority: formData.priority,
            startDate: formData.startDate ? `${formData.startDate}:00.000Z` : undefined,
            endDate: formData.endDate ? `${formData.endDate}:00.000Z` : undefined,
            category: formData.category || undefined,
        };

        const created = await createProject(currentTeamspaceId, dto);
        if (created) {
            addNotification({
                type: 'success',
                title: 'Project Created',
                message: `Project "${formData.name}" has been created successfully.`,
                metadata: { projectId: `${created.id}` }
            });
            onSuccess?.(created);
            onClose?.();
        }
    };

    return (
        <div className="twg-project-form">
            <form id="create-project-form" onSubmit={handleSubmit}>
                <div className="twg-form-section">

                    <EditableField label="Project Name *" icon="text">
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                            className="twg-form-input"
                            required
                        />
                    </EditableField>

                    <EditableField label="Description" icon="file-text">
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                            className="twg-form-textarea"
                            rows={4}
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
                        <EditableField label="Start Date" icon="calendar-check">
                            <input
                                type="datetime-local"
                                value={formData.startDate}
                                onChange={(e) => setFormData((p) => ({ ...p, startDate: e.target.value }))}
                                className="twg-form-input"
                            />
                        </EditableField>

                        <EditableField label="End Date" icon="calendar-x">
                            <input
                                type="datetime-local"
                                value={formData.endDate}
                                onChange={(e) => setFormData((p) => ({ ...p, endDate: e.target.value }))}
                                className="twg-form-input"
                            />
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Category" icon="tag">
                            <input
                                type="text"
                                value={formData.category}
                                onChange={(e) => setFormData((p) => ({ ...p, category: e.target.value }))}
                                className="twg-form-input"
                            />
                        </EditableField>
                    </div>

                </div>

                <div className="twg-modal-actions">
                    <button
                        type="button"
                        className="twg-btn twg-btn-primary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        form="create-project-form"
                        className="twg-btn twg-btn-primary"
                        disabled={loading || !formData.name.trim()}
                    >
                        {loading ? 'Creating...' : 'Create Project'}
                    </button>
                </div>
            </form>
        </div>
    );
};
