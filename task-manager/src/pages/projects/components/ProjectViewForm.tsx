import React from 'react';
import type {Project} from "../../../types/project.ts";
import type {Task} from "../../../types/task.ts";
import {ReadOnlyField} from "../../../components/FieldWrapper.tsx";
import {ProjectTask} from "./ProjectTask.tsx";
import {formatDate} from "../../../utils/formatDate.ts";
import {Link} from "react-router-dom";
import {getPriorityConfig, getStatusConfig, isOverdue} from "../../../utils/utilities.tsx";
import {CommentsSection} from "../../../components/CommentSection.tsx";
import type {Comment} from "../../../types/comment.ts";
import {Attachments} from "../../../components/Attachments/Attachments.tsx";

interface ProjectViewProps {
    project: Project;
    tasks?: Task[];
    comments?: Comment[];
}

const ProjectView: React.FC<ProjectViewProps> = ({project, tasks, comments}) => {

    const formatCurrency = (value: number) =>
        value > 0 ? `${value.toLocaleString('uk-UA')} ₴` : '—';

    return (
        <div className="twg-project-form">
            <div className="twg-form-section">
                <ReadOnlyField
                    label="Description"
                    value={project.description || '—'}
                    className="whitespace-pre-wrap"
                    icon="file-text"
                />

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Status" value={getStatusConfig(project.status).label || '—'}
                                   className={getStatusConfig(project.status).color} icon="activity"/>

                    <ReadOnlyField label="Priority" value={getPriorityConfig(project.priority).label || '—'}
                                   className={getPriorityConfig(project.priority).color} icon="flag"/>
                </div>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField
                        label="Start Date"
                        value={formatDate(project.startDate)} icon="calendar-check"
                        className="twg-date"/>
                    <ReadOnlyField
                        label="End Date"
                        value={formatDate(project.endDate)}
                        icon="calendar-x"
                        className={`twg-date twg-due-date ${isOverdue(project.endDate) ? 'overdue' : ''}`}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Budget" value={formatCurrency(project.budget ?? 0)} icon="wallet"/>
                </div>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Category" value={project.category || '—'} icon="tag"/>
                    <ReadOnlyField
                        label="Tags"
                        icon="tags"
                        value={
                            project.tags?.length
                                ? <div className="twg-project-tags">
                                    {project.tags.map((t) => (
                                        <span key={t.tag.name} className="twg-project-tag">{t.tag.name}</span>
                                    ))}
                                </div>
                                : '—'
                        }
                    />
                </div>
            </div>

            {tasks && (
                <div className="twg-form-section twg-mt-4 twg-mb-2">
                    <h3 className="twg-form-section-title flex items-center gap-3">
                        Tasks
                        <Link className="twg-auth-switch-link" to={`/projects/${project.id}/tasks`}>View All</Link>
                    </h3>

                    {tasks.length > 0 ? (
                        tasks.map(task => (
                            <ProjectTask
                                key={task.id}
                                task={task}
                                formatDate={formatDate}
                                onViewTask={(task: Task) => console.log(task.name)}
                                onEditTask={(task: Task) => console.log("Not implemented.", task.name)}
                                onDeleteTask={(task: Task) => console.log("Not implemented.", task.name)}
                            />
                        ))
                    ) : (
                        <p className="text-gray-500">No Urgent tasks!</p>
                    )}
                </div>
            )}

            <Attachments entity="projects" entityId={project.id} />

            {comments && (
                <CommentsSection
                    entity="projects"
                    entityId={project.id}
                />
            )}

        </div>
    );
};

export default ProjectView;