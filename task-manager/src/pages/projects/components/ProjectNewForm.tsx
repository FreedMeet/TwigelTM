import React, { useState } from 'react';
import { EditableField } from "../../../components/FieldWrapper.tsx";
import { useProjectsStore } from "../../../stores/projectsStore.ts";
import { useTeamspacesStore } from "../../../stores/teamspacesStore.ts";
import { useNotifications } from "../../../layouts/notification/components/NotificationContext.tsx";
import type { Priority, Status } from '@shared/types/enums.ts';
import type { ProjectWithDetails as Project } from "@shared/types/models.ts";
import type { CreateProjectDto } from '@shared/schemas/project.schemas.ts';

const STATUS_OPTIONS: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold']
const PRIORITY_OPTIONS: Priority[] = ['low', 'medium', 'high', 'urgent']

interface CreateProjectFormProps {
    onClose?: () => void;
    onSuccess?: (project: Project) => void;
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
        budget: 0,
        progress: 0,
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
            budget: formData.budget > 0 ? formData.budget : undefined,
            progress: 0,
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
            <form id="create-project-form" onSubmit={handleSubmit} className="twg-slide-panel-form">
                <div className="twg-form-section">

                    <h3 className="twg-form-section-title">New Project</h3>

                    <EditableField label="Project Name *">
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                            className="twg-form-input"
                            required
                        />
                    </EditableField>

                    <EditableField label="Description">
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                            className="twg-form-textarea"
                            rows={4}
                        />
                    </EditableField>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Status">
                            <select
                                value={formData.status}
                                onChange={(e) => setFormData((p) => ({ ...p, status: e.target.value as Status }))}
                                className="twg-form-select"
                            >
                                {STATUS_OPTIONS.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </EditableField>

                        <EditableField label="Priority">
                            <select
                                value={formData.priority}
                                onChange={(e) => setFormData((p) => ({ ...p, priority: e.target.value as Priority }))}
                                className="twg-form-select"
                            >
                                {PRIORITY_OPTIONS.map(p => (
                                    <option key={p} value={p}>{p}</option>
                                ))}
                            </select>
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Start Date">
                            <input
                                type="datetime-local"
                                value={formData.startDate}
                                onChange={(e) => setFormData((p) => ({ ...p, startDate: e.target.value }))}
                                className="twg-form-input"
                            />
                        </EditableField>

                        <EditableField label="End Date">
                            <input
                                type="datetime-local"
                                value={formData.endDate}
                                onChange={(e) => setFormData((p) => ({ ...p, endDate: e.target.value }))}
                                className="twg-form-input"
                            />
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Budget">
                            <input
                                type="number"
                                min={0}
                                value={formData.budget}
                                onChange={(e) => setFormData((p) => ({ ...p, budget: Number(e.target.value) || 0 }))}
                                className="twg-form-input"
                                placeholder="0"
                            />
                        </EditableField>

                        <EditableField label="Category">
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
