import type {Project} from "../../../types/project.ts";
import {InlineEditField, ReadOnlyField} from "../../../components/FieldWrapper.tsx";
import {formatDate} from "../../../utils/formatDate.ts";
import {getPriorityConfig, getStatusConfig, isOverdue} from "../../../utils/utilities.tsx";
import {CommentsSection} from "../../../components/CommentSection.tsx";
import {Attachments} from "../../../components/Attachments/Attachments.tsx";
import {ListTodo} from "lucide-react";
import {CompactTaskCard} from "../../../components/CompactTaskCard.tsx";
import {Link} from "react-router-dom";
import {type FC, useEffect, useMemo} from "react";
import {filterAndSortItems} from "../../../utils/filterAndSort.ts";
import {taskConfig} from "../../../lib/filtersConfigs.ts";
import {useTasksStore} from "../../../stores/tasksStore.ts";
import {useTeamspacesStore} from "../../../stores/teamspacesStore.ts";
import {useCommentsStore} from "../../../stores/commentsStore.ts";
import {useProjectsStore} from "../../../stores/projectsStore.ts";
import type {UpdateProjectDto} from "../../../api/projects.ts";
import type {Priority, Status} from "../../../types/enums.ts";

interface ProjectViewProps {
    project: Project;
    onSuccess?: (updated: Project) => void;
}

const STATUS_OPTIONS: Status[] = ['not_started', 'in_progress', 'done', 'cancelled', 'on_hold'];
const PRIORITY_OPTIONS: Priority[] = ['low', 'medium', 'high', 'urgent'];

const ProjectView: FC<ProjectViewProps> = ({project, onSuccess}) => {

    const {tasks, fetchTasks} = useTasksStore();
    const {currentTeamspaceId} = useTeamspacesStore();
    const {comments, fetchComments} = useCommentsStore();
    const {updateProject} = useProjectsStore();

    useEffect(() => {
        if (currentTeamspaceId) {
            void fetchTasks(currentTeamspaceId, project.id);
            void fetchComments(currentTeamspaceId, 'projects', project.id);
        }
    }, [fetchTasks, fetchComments, currentTeamspaceId, project]);

    const filteredTasks = useMemo(() => {
        return filterAndSortItems(tasks, taskConfig, {sortBy: 'priority'});
    }, [tasks]);

    const formatCurrency = (value: number) =>
        value > 0 ? `${value.toLocaleString('uk-UA')} ₴` : '—';

    const handleSave = async (patch: Partial<UpdateProjectDto>) => {
        if (!currentTeamspaceId) return;
        const updated = await updateProject(currentTeamspaceId, project.id, patch);
        if (updated) onSuccess?.(updated);
    };

    const toDatetimeLocal = (date: string | Date | undefined) =>
        date ? new Date(date).toISOString().slice(0, 16) : '';

    const fromDatetimeLocal = (value: string | number): string | undefined => {
        if (!value) return undefined;
        const str = String(value);
        if (str.length === 10) return `${str}T00:00:00.000Z`;
        if (str.length === 16) return `${str}:00.000Z`;
        return undefined;
    };

    const statusOptions = STATUS_OPTIONS.map((s) => ({
        value: s,
        label: getStatusConfig(s).label,
    }));

    const priorityOptions = PRIORITY_OPTIONS.map((p) => ({
        value: p,
        label: getPriorityConfig(p).label,
    }));

    return (
        <div className="twg-project-form">
            <div className="twg-form-section">

                <InlineEditField
                    label="Description"
                    value={project.description || ''}
                    className="whitespace-pre-wrap"
                    icon="file-text"
                    type="textarea"
                    onSave={(val) => handleSave({description: String(val) || undefined})}
                />

                <div className="twg-form-row twg-gap-4">
                    <InlineEditField
                        label="Status"
                        value={project.status}
                        displayValue={
                            <span className={`${getStatusConfig(project.status).color} twg-readonly-value`}>
                                {getStatusConfig(project.status).label}
                            </span>
                        }
                        icon="activity"
                        type="select"
                        options={statusOptions}
                        onSave={(val) => handleSave({status: val as Status})}
                    />

                    <InlineEditField
                        label="Priority"
                        value={project.priority}
                        displayValue={
                            <span className={`${getPriorityConfig(project.priority).color} twg-readonly-value`}>
                                {getPriorityConfig(project.priority).label}
                            </span>
                        }
                        icon="flag"
                        type="select"
                        options={priorityOptions}
                        onSave={(val) => handleSave({priority: val as Priority})}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">
                    <InlineEditField
                        label="Start Date"
                        value={toDatetimeLocal(project.startDate)}
                        displayValue={formatDate(project.startDate)}
                        icon="calendar-check"
                        className="twg-date"
                        type="datetime-local"
                        onSave={(val) => handleSave({startDate: fromDatetimeLocal(val)})}
                    />
                    <InlineEditField
                        label="End Date"
                        value={toDatetimeLocal(project.endDate)}
                        displayValue={formatDate(project.endDate)}
                        icon="calendar-x"
                        className={`twg-date twg-due-date ${isOverdue(project.endDate) ? 'overdue' : ''}`}
                        type="datetime-local"
                        onSave={(val) => handleSave({endDate: fromDatetimeLocal(val)})}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">
                    <InlineEditField
                        label="Budget"
                        value={project.budget ?? 0}
                        displayValue={formatCurrency(project.budget ?? 0)}
                        icon="wallet"
                        type="number"
                        onSave={(val) => handleSave({budget: Number(val) > 0 ? Number(val) : undefined})}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">
                    <InlineEditField
                        label="Category"
                        value={project.category || ''}
                        icon="tag"
                        type="text"
                        onSave={(val) => handleSave({category: String(val) || undefined})}
                    />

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

            {filteredTasks && (
                <div className="twg-form-section twg-mt-4 twg-mb-2">
                    <span className="twg-attachments-title twg-mb-2">
                        <ListTodo size={14}/>
                        Tasks
                        {filteredTasks.length > 0 && (
                            <span className="twg-attachments-count">{filteredTasks.length}</span>
                        )}
                        <Link className="twg-auth-switch-link" to={`/projects/${project.id}/tasks`}>All tasks</Link>
                    </span>

                    {filteredTasks.length > 0 ? (
                        filteredTasks.map(task => (
                            <CompactTaskCard key={task.id} task={task} formatDate={formatDate}
                                             onViewTask={(task) => console.log(task)}/>
                        ))
                    ) : (
                        <p className="text-gray-500">No tasks!</p>
                    )}
                </div>
            )}

            <Attachments entity="projects" entityId={project.id}/>

            {comments && (
                <CommentsSection entity="projects" entityId={project.id}/>
            )}
        </div>
    );
};

export default ProjectView;