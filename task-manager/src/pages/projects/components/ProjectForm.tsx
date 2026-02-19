import React, {useState} from 'react';
import type {Project} from "../../../types/project.ts";
import type {Attachment} from "../../../types/attachment.ts";
import ImageUpload from "../../../components/ImageUpload.tsx";
import {EditableField, ReadOnlyField} from "../../../components/FieldWrapper.tsx";
import {ProjectTask} from "./ProjectTask.tsx";
import type {Task} from "../../../types/task.ts";
import {formatDate} from "../../../utils/formatDate.ts";
import {Link} from "react-router-dom";
import type {TagOnEntity} from "../../../types/tag.ts";

interface ProjectFormProps {
    isEdit?: boolean;
    project?: Project | null;
    tasks?: Task[]
    onSave: (projectId: number, projectData: Partial<Project>) => void;
    onClose: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({
                                                     project,
                                                     tasks,
                                                     onSave,
                                                     onClose,
                                                     isEdit,
                                                 }) => {
    const isNew = !project;

    const [formData, setFormData] = useState({
        name: project?.name || '',
        description: project?.description || '',
        status: project?.status || 'planning' as Project['status'],
        priority: project?.priority || 'medium' as Project['priority'],
        startDate: project?.startDate
            ? new Date(project.startDate).toISOString().slice(0, 16)
            : '',
        endDate: project?.endDate
            ? new Date(project.endDate).toISOString().slice(0, 16)
            : '',
        budget: project?.budget ?? 0,
        progress: project?.progress ?? 0,
        tags: project?.tags?.map((t) => t.tag.name).join(', ') || '',
        category: project?.category || 'All',
    });

    const [attachments, setAttachments] = useState<Attachment[]>(project?.attachments || []);

    const handleSubmit = (e: React.FormEvent) => {
        if (!isEdit) {
            e.preventDefault();
            return;
        }

        e.preventDefault();

        const tagsArray = formData.tags
            ? formData.tags
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
                .map((name) => ({tag: {name}}))
            : [];

        const projectData: Partial<Project> = {
            ...formData,
            startDate: formData.startDate ? new Date(formData.startDate) : undefined,
            endDate: formData.endDate ? new Date(formData.endDate) : undefined,
            budget: formData.budget > 0 ? formData.budget : undefined,
            progress: formData.progress,
            tags: tagsArray as TagOnEntity[],
            attachments,
        };

        onSave(project?.id || 0, projectData);
    };

    const formatCurrency = (value: number) =>
        value > 0 ? `${value.toLocaleString('uk-UA')} ₴` : '—';


    return (
        <div className="twg-project-form">
            <form id="project-form" onSubmit={handleSubmit} className="twg-slide-panel-form">
                <div className="twg-form-section">

                    <h3 className="twg-form-section-title">General information</h3>

                    {isEdit ? (
                        <EditableField label="Project Name *">
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData((p) => ({...p, name: e.target.value}))}
                                className="twg-form-input"
                                required
                            />
                        </EditableField>
                    ) : (
                        <ReadOnlyField
                            label="Project Name"
                            value={project?.name || '—'}
                            className="twg-text-xl font-semibold"
                        />
                    )}

                    {isEdit ? (
                        <EditableField label="Description">
                              <textarea
                                  value={formData.description}
                                  onChange={(e) => setFormData((p) => ({...p, description: e.target.value}))}
                                  className="twg-form-textarea"
                                  rows={4}
                              />
                        </EditableField>
                    ) : (
                        <ReadOnlyField
                            label="Description"
                            value={project?.description || '—'}
                            className="whitespace-pre-wrap"
                        />
                    )}

                    <div className="twg-form-row twg-gap-4">
                        {isEdit ? (
                            <EditableField label="Status">
                                <select
                                    value={formData.status}
                                    onChange={(e) =>
                                        setFormData((p) => ({...p, status: e.target.value as Project['status']}))
                                    }
                                    className="twg-form-select"
                                >
                                    <option value="planning">planning</option>
                                    <option value="active">active</option>
                                    <option value="completed">completed</option>
                                    <option value="on-hold">on-hold</option>
                                    <option value="cancelled">cancelled</option>
                                </select>
                            </EditableField>
                        ) : (
                            <ReadOnlyField label="Status" value={project?.status || '—'}/>
                        )}

                        {isEdit ? (
                            <EditableField label="Priority">
                                <select
                                    value={formData.priority}
                                    onChange={(e) =>
                                        setFormData((p) => ({...p, priority: e.target.value as Project['priority']}))
                                    }
                                    className="twg-form-select"
                                >
                                    <option value="low">low</option>
                                    <option value="medium">medium</option>
                                    <option value="high">high</option>
                                    <option value="urgent">urgent</option>
                                </select>
                            </EditableField>
                        ) : (
                            <ReadOnlyField label="Priority" value={project?.priority || '—'}/>
                        )}
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        {isEdit ? (
                            <EditableField label="Start Date">
                                <input
                                    type="datetime-local"
                                    value={formData.startDate}
                                    onChange={(e) => setFormData((p) => ({...p, startDate: e.target.value}))}
                                    className="twg-form-input"
                                />
                            </EditableField>
                        ) : (
                            <ReadOnlyField label="Start Date" value={formatDate(formData.startDate)}/>
                        )}

                        {isEdit ? (
                            <EditableField label="End Date">
                                <input
                                    type="datetime-local"
                                    value={formData.endDate}
                                    onChange={(e) => setFormData((p) => ({...p, endDate: e.target.value}))}
                                    className="twg-form-input"
                                />
                            </EditableField>
                        ) : (
                            <ReadOnlyField label="End Date" value={formatDate(formData.endDate)}/>
                        )}
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        {isEdit ? (
                            <EditableField label="Budget">
                                <input
                                    type="number"
                                    min={0}
                                    value={formData.budget}
                                    onChange={(e) => setFormData((p) => ({...p, budget: Number(e.target.value) || 0}))}
                                    className="twg-form-input"
                                    placeholder="0"
                                />
                            </EditableField>
                        ) : (
                            <ReadOnlyField label="Budget" value={formatCurrency(project?.budget ?? 0)}/>
                        )}
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        {isEdit ? (
                            <EditableField label="Category">
                                <input
                                    type="text"
                                    value={formData.category}
                                    onChange={(e) => setFormData((p) => ({...p, category: e.target.value}))}
                                    className="twg-form-input"
                                />
                            </EditableField>
                        ) : (
                            <ReadOnlyField label="Category" value={project?.category || '—'}/>
                        )}

                        {isEdit ? (
                            <EditableField label="Tags">
                                <input
                                    type="text"
                                    value={formData.tags}
                                    onChange={(e) => setFormData((p) => ({...p, tags: e.target.value}))}
                                    className="twg-form-input"
                                    placeholder="tag1, tag2, tag3"
                                />
                            </EditableField>
                        ) : (
                            <ReadOnlyField
                                label="Tags"
                                value={
                                    project?.tags?.length
                                        ? project.tags.map((t) => t.tag.name).join(', ')
                                        : '—'
                                }
                            />
                        )}
                    </div>

                    {isEdit ? (
                        <ImageUpload
                            attachments={attachments}
                            onAttachmentsChange={setAttachments}
                            maxFiles={10}
                            maxFileSize={10 * 1024 * 1024}
                            acceptedTypes={['image/*', '.pdf', '.doc', '.docx', '.txt']}
                        />
                    ) : (
                        <div className="twg-attachments-readonly">
                            {attachments.length === 0 ? (
                                <p className="text-gray-500">No attachments</p>
                            ) : (
                                <ul className="list-disc pl-5 space-y-1">
                                    {attachments.map((att) => (
                                        <li key={att.id || att.name}>
                                            {att.name} {att.size ? `(${Math.round(att.size / 1024)} KB)` : ''}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>

                {!isEdit && project && tasks && (
                    <div className="twg-form-section twg-mt-4">
                        <h3 className="twg-form-section-title flex items-center gap-3">
                            Tasks
                            <Link className="twg-auth-switch-link" to={`/projects/${project.id}/tasks`}>View All</Link>
                        </h3>

                        {tasks?.length > 0 ? (
                            tasks.map(task => (
                                <ProjectTask
                                    key={task.id}
                                    task={task}
                                    formatDate={formatDate}
                                    onViewTask={(task: Task) => {
                                        console.log(task.name);
                                    }}
                                />
                            ))
                        ) : (
                            <p className="text-gray-500">No Urgent tasks!</p>
                        )}
                    </div>
                )}


                <div className="twg-modal-actions">
                    <button
                        type="button"
                        className="twg-btn twg-btn-primary"
                        onClick={onClose}
                    >
                        {isEdit ? 'Cancel' : 'Close'}
                    </button>

                    {isEdit && (
                        <button
                            type="submit"
                            form="project-form"
                            className="twg-btn twg-btn-primary"
                        >
                            {isNew ? 'Create' : 'Save Changes'}
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ProjectForm;