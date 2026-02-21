import {useEffect, useMemo, useState} from "react"
import {useParams} from "react-router-dom"
import {useTasksStore} from "../../stores/tasksStore.ts"
import {useProjectsStore} from "../../stores/projectsStore.ts"
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts"
import {ProjectTask} from "../projects/components/ProjectTask.tsx"
import {TasksEmptyState} from "./components/TasksEmptyState.tsx"
import {TaskDetail} from "./components/TaskDetail.tsx"
import {Filters} from "../../components/Filters.tsx"
import {Header} from "../../components/Header.tsx"
import SlidePanel from "../../layouts/SlidePanel.tsx"
import {filterAndSortItems} from "../../utils/filterAndSort.ts"
import {taskConfig} from "../../lib/filtersConfigs.ts"
import {formatDate} from "../../utils/formatDate.ts"
import type {Task} from "../../types/task.ts"
import type {Project} from "../../types/project.ts"
import type {Priority, SortByEnum, Status} from "../../types/enums.ts"
import {CreateTaskForm} from "./components/TaskNewForm.tsx";
import {TaskEditForm} from "./components/TaskEditForm.tsx";

export const TasksPage = () => {
    const {projectId} = useParams<{ projectId: string }>()

    const {tasks, loading, error, fetchTasks} = useTasksStore()
    const {fetchProjects, currentProject, fetchProjectById} = useProjectsStore()
    const {currentTeamspaceId} = useTeamspacesStore()

    const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

    const [viewingTask, setViewingTask] = useState<Task | null>(null)
    const [editingTask, setEditingTask] = useState<Task | null>(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all")
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all")
    const [sortBy, setSortBy] = useState<SortByEnum>("priority")

    const [groupedTasks, setGroupedTasks] = useState<{ project: Project; tasks: Task[] }[]>([])

    useEffect(() => {
        console.log(editingTask)
    }, [editingTask]);

    useEffect(() => {
        if (!currentTeamspaceId) return

        const loadAll = async () => {
            await fetchProjects(currentTeamspaceId)

            const result: { project: Project; tasks: Task[] }[] = []
            const projects = useProjectsStore.getState().projects

            for (const project of projects) {
                await useTasksStore.getState().fetchTasks(currentTeamspaceId, project.id)
                result.push({
                    project,
                    tasks: useTasksStore.getState().tasks,
                })
            }

            setGroupedTasks(result)
        }

        if (projectId) {
            void fetchTasks(currentTeamspaceId, Number(projectId))
            void fetchProjectById(currentTeamspaceId, Number(projectId))
            return
        } else {
            void loadAll()
        }
    }, [projectId, currentTeamspaceId, fetchTasks, fetchProjects, fetchProjectById])

    const allTasks = useMemo(() => {
        return projectId ? tasks : groupedTasks.flatMap(g => g.tasks)
    }, [projectId, tasks, groupedTasks])

    const allFilteredTasks = useMemo(() => {
        return filterAndSortItems(allTasks, taskConfig, {
            searchQuery,
            status: statusFilter,
            priority: priorityFilter,
            sortBy,
        })
    }, [allTasks, searchQuery, statusFilter, priorityFilter, sortBy])

    const groupedFilteredTasks = useMemo(() => {
        if (projectId) return []

        return groupedTasks
            .map(group => ({
                project: group.project,
                tasks: allFilteredTasks.filter(t => t.projectId === group.project.id),
            }))
            .filter(group => group.tasks.length > 0)
    }, [projectId, groupedTasks, allFilteredTasks])

    const pageTitle = projectId
        ? `Tasks of ${currentProject?.name ?? ""}`
        : "All Tasks"

    const closePanel = () => {
        setViewingTask(null)
        setEditingTask(null)
        setIsCreateOpen(false)
    }

    const panelTitle = isCreateOpen
        ? "New Task"
        : editingTask
            ? editingTask.name
            : "Task Details"


    return (
        <div className="twg-task-manager">

            <Header
                title={pageTitle}
                filteredCount={allFilteredTasks.length}
                totalCount={allTasks.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={() => setIsCreateOpen(true)}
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

            {loading && <TasksEmptyState type="loading"/>}
            {error && <TasksEmptyState type="error" message={error}/>}
            {!loading && !error && allFilteredTasks.length === 0 && (
                <TasksEmptyState type="empty"/>
            )}

            {projectId && !loading && !error && (
                <div className={`twg-task-${viewMode}`}>
                    {allFilteredTasks.map(task => (
                        <ProjectTask
                            key={task.id}
                            task={task}
                            formatDate={formatDate}
                            onViewTask={task => setViewingTask(task)}
                            onEditTask={task => setEditingTask(task)}
                            onDeleteTask={tasks => console.log(tasks)}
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
                                onViewTask={task => setViewingTask(task)}
                                onEditTask={task => setEditingTask(task)}
                                onDeleteTask={tasks => console.log(tasks)}
                            />
                        ))}
                    </div>
                </div>
            ))}

            <SlidePanel
                isOpen={!!viewingTask || !!editingTask || isCreateOpen}
                onClose={closePanel}
                title={panelTitle}
                width="xl"
            >
                {isCreateOpen && projectId ? (
                    <CreateTaskForm
                        projectId={projectId}
                        onSuccess={closePanel}
                        onCancel={closePanel}
                    />
                ) : editingTask ? (
                    <TaskEditForm
                        task={editingTask}
                        projectId={editingTask.projectId}
                        onSuccess={closePanel}
                        onCancel={closePanel}
                    />
                ) : viewingTask && (
                    <TaskDetail
                        task={viewingTask}
                        projectName={currentProject?.name}
                    />
                )}
            </SlidePanel>

        </div>
    )
}