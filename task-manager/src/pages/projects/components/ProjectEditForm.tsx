import React, {useState} from 'react';
import type {Project} from "../../../types/project.ts";
import type {Attachment} from "../../../types/attachment.ts";
import ImageUpload from "../../../components/ImageUpload.tsx";
import {EditableField} from "../../../components/FieldWrapper.tsx";
import type {UpdateProjectDto} from "../../../api/projects.ts";
import {useProjectsStore} from "../../../stores/projectsStore.ts";
import {useTeamspacesStore} from "../../../stores/teamspacesStore.ts";
import type {Priority, Status} from "../../../types/enums.ts";
import {getPriorityConfig, getStatusConfig} from "../../../utils/utilities.tsx";

interface ProjectEditFormProps {
    project: Project;
    onClose: () => void;
    onSuccess?: (project: Project) => void;
}

const ProjectEditForm: React.FC<ProjectEditFormProps> = ({project, onClose, onSuccess}) => {
    const STATUS_OPTIONS: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold'];
    const PRIORITY_OPTIONS: Priority[] = ['low', 'medium', 'high', 'urgent'];

    const {updateProject, loading} = useProjectsStore();
    const {currentTeamspaceId} = useTeamspacesStore();

    const [formData, setFormData] = useState({
        name: project.name || '',
        description: project.description || '',
        status: project.status,
        priority: project.priority,
        startDate: project.startDate
            ? new Date(project.startDate).toISOString().slice(0, 16)
            : '',
        endDate: project.endDate
            ? new Date(project.endDate).toISOString().slice(0, 16)
            : '',
        budget: project.budget ?? 0,
        progress: project.progress ?? 0,
        tags: project.tags?.map((t) => t.tag.name).join(', ') || '',
        category: project.category || '',
    });

    const [attachments, setAttachments] = useState<Attachment[]>(project.attachments || []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentTeamspaceId) return;

        const dto: UpdateProjectDto = {
            name: formData.name,
            description: formData.description || undefined,
            status: formData.status,
            priority: formData.priority,
            startDate: formData.startDate ? `${formData.startDate}:00.000Z` : undefined,
            endDate: formData.endDate ? `${formData.endDate}:00.000Z` : undefined,
            budget: formData.budget > 0 ? formData.budget : undefined,
            progress: formData.progress,
            category: formData.category || undefined,
        };

        const updated = await updateProject(currentTeamspaceId, project.id, dto);
        if (updated) {
            onSuccess?.(updated);
            onClose();
        }
    };

    return (
        <div className="twg-project-form">
            <form id="project-edit-form" onSubmit={handleSubmit}>
                <div className="twg-form-section">

                    <EditableField label="Project Name *" icon="text">
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData((p) => ({...p, name: e.target.value}))}
                            className="twg-form-input"
                            required
                        />
                    </EditableField>

                    <EditableField label="Description" icon="file-text">
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData((p) => ({...p, description: e.target.value}))}
                            className="twg-form-textarea"
                            rows={4}
                        />
                    </EditableField>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Status" icon="activity">
                            <select
                                value={formData.status}
                                className={`twg-form-select ${getStatusConfig(formData.status).color}`}
                                onChange={(e) => setFormData((p) => ({...p, status: e.target.value as Status}))}
                            >
                                {STATUS_OPTIONS.map(p => (
                                    <option key={p} value={p}>{getStatusConfig(p).label}</option>
                                ))}
                            </select>
                        </EditableField>

                        <EditableField label="Priority" icon="flag">
                            <select
                                value={formData.priority}
                                className={`twg-form-select ${getPriorityConfig(formData.priority).color}`}
                                onChange={(e) => setFormData((p) => ({...p, priority: e.target.value as Priority}))}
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
                                onChange={(e) => setFormData((p) => ({...p, startDate: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>

                        <EditableField label="End Date" icon="calendar-x">
                            <input
                                type="datetime-local"
                                value={formData.endDate}
                                onChange={(e) => setFormData((p) => ({...p, endDate: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Budget" icon="wallet">
                            <input
                                type="number"
                                min={0}
                                value={formData.budget}
                                onChange={(e) => setFormData((p) => ({...p, budget: Number(e.target.value) || 0}))}
                                className="twg-form-input"
                                placeholder="0"
                            />
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Category" icon="tag">
                            <input
                                type="text"
                                value={formData.category}
                                onChange={(e) => setFormData((p) => ({...p, category: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>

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

                    <ImageUpload
                        attachments={attachments}
                        onAttachmentsChange={setAttachments}
                        maxFiles={10}
                        maxFileSize={10 * 1024 * 1024}
                        acceptedTypes={['image/*', '.pdf', '.doc', '.docx', '.txt']}
                    />
                </div>

                <div className="twg-modal-actions">
                    <button type="button" className="twg-btn twg-btn-primary" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="project-edit-form"
                        className="twg-btn twg-btn-primary"
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProjectEditForm;