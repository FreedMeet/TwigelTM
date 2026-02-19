import {useEffect, useMemo, useState} from "react";
import {useParams} from "react-router-dom";
import {useTasksStore} from "../../stores/tasksStore.ts";
import {ProjectTask} from "../projects/components/ProjectTask.tsx";
import {formatDate} from "../../utils/formatDate.ts";
import {Filters} from "../../components/Filters.tsx";
import {filterAndSortItems} from "../../utils/filterAndSort.ts";
import {taskConfig} from "../../lib/filtersConfigs.ts";
import type {Priority, SortByEnum, Status, ViewModeEnum} from "../../types/enums.ts";
import {TasksEmptyState} from "./components/TasksEmptyState.tsx";
import {useProjectsStore} from "../../stores/projectsStore.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import type {Task} from "../../types/task.ts";
import {TaskDetail} from "./components/TaskDetail.tsx";
import {Header} from "../../components/Header.tsx";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";
import type {Project} from "../../types/project.ts";

export const TasksPage = () => {
    const {projectId} = useParams<{ projectId: string }>();

    const {tasks, loading, error, fetchTasks} = useTasksStore();
    const {fetchProjects, currentProject, fetchProjectById} = useProjectsStore();

    const {currentTeamspaceId} = useTeamspacesStore();

    const [viewMode, setViewMode] = useState<ViewModeEnum>("grid");

    const [viewingTask, setViewingTask] = useState<Task | null>(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("priority");

    const [groupedTasks, setGroupedTasks] = useState<
        { project: Project; tasks: Task[] }[]
    >([]);

    const [isOpen, setIsOpen] = useState(false);


    useEffect(() => {
        if (!currentTeamspaceId) return;

        if (projectId) {
            void fetchTasks(currentTeamspaceId, Number(projectId));
            void fetchProjectById(currentTeamspaceId, Number(projectId));
            return;
        }

        const loadAll = async () => {
            await fetchProjects(currentTeamspaceId);

            const result: {
                project: Project;
                tasks: Task[];
            }[] = [];

            const projects = useProjectsStore.getState().projects;

            for (const project of projects) {
                await useTasksStore
                    .getState()
                    .fetchTasks(currentTeamspaceId, project.id);

                result.push({
                    project,
                    tasks: useTasksStore.getState().tasks,
                });
            }

            setGroupedTasks(result);
        };

        void loadAll();

    }, [
        projectId,
        currentTeamspaceId,
        fetchTasks,
        fetchProjects,
        fetchProjectById,
    ]);


    const allTasks = useMemo(() => {
        return projectId
            ? tasks
            : groupedTasks.flatMap(g => g.tasks);
    }, [projectId, tasks, groupedTasks]);

    const allFilteredTasks = useMemo(() => {
        return filterAndSortItems(allTasks, taskConfig, {
            searchQuery,
            status: statusFilter,
            priority: priorityFilter,
            sortBy,
        });
    }, [
        allTasks,
        searchQuery,
        statusFilter,
        priorityFilter,
        sortBy,
    ]);


    const groupedFilteredTasks = useMemo(() => {
        if (projectId) return [];

        return groupedTasks
            .map(group => ({
                project: group.project,
                tasks: allFilteredTasks.filter(
                    task => task.projectId === group.project.id
                ),
            }))
            // убираем пустые проекты
            .filter(group => group.tasks.length > 0);

    }, [projectId, groupedTasks, allFilteredTasks]);

    const pageTitle = projectId
        ? `Tasks of ${currentProject?.name ?? ""}`
        : "All Tasks";

    const viewTaskEvent = (task: Task) => {
        setIsOpen(true);
        setViewingTask(task);
    };

    const onClose = () => {
        setIsOpen(false);
    };

    return (
        <div className="twg-task-manager">

            <Header
                title={pageTitle}
                filteredCount={allFilteredTasks.length}
                totalCount={allTasks.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
            />

            <Filters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                priorityFilter={priorityFilter}
                setPriorityFilter={setPriorityFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
            />

            <TasksEmptyState
                loading={loading}
                error={error}
                filteredTasks={allFilteredTasks}
            />

            {projectId && (
                <div className={`twg-task-${viewMode}`}>
                    {allFilteredTasks.map(task => (
                        <ProjectTask
                            key={task.id}
                            task={task}
                            formatDate={formatDate}
                            onViewTask={viewTaskEvent}
                        />
                    ))}
                </div>
            )}

            {!projectId && groupedFilteredTasks.map(group => (
                <div key={group.project.id}>

                    <h3 className="twg-project-title twg-mb-4 twg-mt-4">
                        {group.project.name}
                    </h3>

                    <div className={`twg-task-${viewMode}`}>
                        {group.tasks.map(task => (
                            <ProjectTask
                                key={task.id}
                                task={task}
                                formatDate={formatDate}
                                onViewTask={viewTaskEvent}
                            />
                        ))}
                    </div>

                </div>
            ))}

            <SlidePanel
                isOpen={isOpen}
                onClose={onClose}
                title="Task Details"
                width="xl"
            >
                {viewingTask && (
                    <TaskDetail
                        task={viewingTask}
                        projectName={currentProject?.name}
                    />
                )}
            </SlidePanel>

        </div>
    );
};
