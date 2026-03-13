import { useEffect, useMemo, useState, useCallback } from "react"
import { useTasksStore } from "../../stores/tasksStore.ts"
import { useProjectsStore } from "../../stores/projectsStore.ts"
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts"
import { ProjectTask } from "../projects/components/ProjectTask.tsx"
import { TasksEmptyState } from "./components/TasksEmptyState.tsx"
import { TaskDetail } from "./components/TaskDetail.tsx"
import { TaskNewForm } from "./components/TaskNewForm.tsx"
import { Filters } from "../../components/Filters.tsx"
import { Header } from "../../components/Header.tsx"
import SlidePanel from "../../layouts/SlidePanel.tsx"
import { filterAndSortItems } from "../../utils/filterAndSort.ts"
import { taskConfig } from "../../lib/filtersConfigs.ts"
import { formatDate } from "../../utils/formatDate.ts"
import type { TaskWithDependencies as Task, ProjectWithDetails as Project } from "@shared/types/models.ts"
import type { SortByEnum } from "../../types/enums.ts"
import type { Priority, Status } from "@shared/types/enums.ts"
import { useUiStore } from "../../stores/uiStore.ts"
import { ProjectTaskCompact } from "./components/TaskCompactCard.tsx"

export const AllTasksPage = () => {
    const { fetchProjects } = useProjectsStore()
    const { currentTeamspaceId } = useTeamspacesStore()
    const { viewMode, setViewMode, openAside } = useUiStore()

    const [viewingTaskId, setViewingTaskId] = useState<number | null>(null)
    const [showCreateModal, setShowCreateModal] = useState(false)

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all")
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all")
    const [sortBy, setSortBy] = useState<SortByEnum>("priority")

    const [groupedTasks, setGroupedTasks] = useState<{ project: Project; tasks: Task[] }[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!currentTeamspaceId) return

        const loadAll = async () => {
            setLoading(true)
            setError(null)
            try {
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
            } catch (e) {
                setError(e instanceof Error ? e.message : "Ошибка загрузки")
            } finally {
                setLoading(false)
            }
        }

        void loadAll()
    }, [currentTeamspaceId, fetchProjects])

    const allTasks = useMemo(() => groupedTasks.flatMap(g => g.tasks), [groupedTasks])

    const allFilteredTasks = useMemo(() => {
        return filterAndSortItems(allTasks, taskConfig, {
            searchQuery,
            status: statusFilter,
            priority: priorityFilter,
            sortBy,
        })
    }, [allTasks, searchQuery, statusFilter, priorityFilter, sortBy])

    const groupedFilteredTasks = useMemo(() => {
        return groupedTasks
            .map(group => ({
                project: group.project,
                tasks: allFilteredTasks.filter(t => t.projectId === group.project.id),
            }))
            .filter(group => group.tasks.length > 0)
    }, [groupedTasks, allFilteredTasks])

    const viewingTask = useMemo(
        () => allTasks.find(t => t.id === viewingTaskId) ?? null,
        [allTasks, viewingTaskId]
    )

    const asideTask = useMemo(
        () => viewingTask ?? allFilteredTasks[0] ?? null,
        [viewingTask, allFilteredTasks]
    )

    const viewTaskEvent = useCallback((task: Task) => {
        if (showCreateModal) setShowCreateModal(false)
        setViewingTaskId(task.id)
    }, [showCreateModal])

    useEffect(() => {
        if (showCreateModal) {
            openAside("New Task", <TaskNewForm onSuccess={viewTaskEvent} />)
            return
        }
        if (!asideTask) return
        openAside(asideTask.name, <TaskDetail task={asideTask} />)
    }, [asideTask, openAside, showCreateModal, viewTaskEvent])

    const onDeleteTask = (task: Task) => {
        if (currentTeamspaceId) {
            void useTasksStore.getState().deleteTask(currentTeamspaceId, task.projectId, task.id)
            setGroupedTasks(prev =>
                prev.map(g => ({
                    ...g,
                    tasks: g.tasks.filter(t => t.id !== task.id),
                }))
            )
        }
    }

    const closePanel = () => {
        setViewingTaskId(null)
        setShowCreateModal(false)
    }

    return (
        <div className="twg-task-manager">
            <Header
                title="All Tasks"
                filteredCount={allFilteredTasks.length}
                totalCount={allTasks.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={() => setShowCreateModal(true)}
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

            {loading && <TasksEmptyState type="loading" />}
            {error && <TasksEmptyState type="error" message={error} />}
            {!loading && !error && allFilteredTasks.length === 0 && (
                <TasksEmptyState type="empty" />
            )}

            {!loading && !error && groupedFilteredTasks.map(group => (
                <div key={group.project.id}>
                    <h3 className="twg-project-title twg-mb-4 twg-mt-4">
                        {group.project.name}
                    </h3>
                    <div className={`twg-task-${viewMode}`}>
                        {group.tasks.map(task => (
                            viewMode === "list"
                                ? <ProjectTaskCompact
                                    key={task.id}
                                    task={task}
                                    formatDate={formatDate}
                                    onViewTask={() => viewTaskEvent(task)}
                                    onDeleteTask={onDeleteTask}
                                />
                                : <ProjectTask
                                    key={task.id}
                                    task={task}
                                    formatDate={formatDate}
                                    onViewTask={() => viewTaskEvent(task)}
                                    onDeleteTask={onDeleteTask}
                                />
                        ))}
                    </div>
                </div>
            ))}

            {viewMode === 'grid' && (
                <SlidePanel
                    isOpen={!!viewingTask || showCreateModal}
                    onClose={closePanel}
                    title={showCreateModal ? "New Task" : "Task Details"}
                    width="xl"
                >
                    {showCreateModal && (
                        <TaskNewForm
                            onSuccess={closePanel}
                            onClose={closePanel}
                        />
                    )}
                    {viewingTask && (
                        <TaskDetail task={viewingTask} />
                    )}
                </SlidePanel>
            )}
        </div>
    )
}
