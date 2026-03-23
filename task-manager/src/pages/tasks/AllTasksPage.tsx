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
import type { TaskWithDependencies as Task } from "@shared/types/models.ts"
import type { SortByEnum } from "../../types/enums.ts"
import type { Priority, Status } from "@shared/types/enums.ts"
import { useUiStore } from "../../stores/uiStore.ts"
import { useAsideStore } from "../../stores/asideStore.ts"
import { ProjectTaskCompact } from "./components/TaskCompactCard.tsx"

export const AllTasksPage = () => {
    const { fetchProjects, projects } = useProjectsStore()
    const { currentTeamspaceId } = useTeamspacesStore()
    const { viewMode, setViewMode } = useUiStore()
    const { fetchAllTasks, tasksByProject, deleteTask } = useTasksStore()
    const { pushAside, replaceAside, closeAside } = useAsideStore()

    const [viewingTaskId, setViewingTaskId] = useState<number | null>(null)
    const [showCreateModal, setShowCreateModal] = useState(false)

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all")
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all")
    const [sortBy, setSortBy] = useState<SortByEnum>("priority")

    const [pageLoading, setPageLoading] = useState(false)
    const [pageError, setPageError] = useState<string | null>(null)

    useEffect(() => {
        if (!currentTeamspaceId) return

        const load = async () => {
            setPageLoading(true)
            setPageError(null)
            try {
                await Promise.all([
                    fetchProjects(currentTeamspaceId),
                    fetchAllTasks(currentTeamspaceId),
                ])
            } catch (e) {
                setPageError(e instanceof Error ? e.message : "Ошибка загрузки")
            } finally {
                setPageLoading(false)
            }
        }

        void load()
    }, [currentTeamspaceId])

    const groupedTasks = useMemo(() =>
        projects.map(project => ({
            project,
            tasks: tasksByProject[project.id] ?? [],
        }))
        , [projects, tasksByProject])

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
        setShowCreateModal(false)
        setViewingTaskId(task.id)
    }, [])

    useEffect(() => {
        closeAside()
        if (!asideTask) {
            pushAside("New Task", <TaskNewForm onSuccess={viewTaskEvent} />)
        } else {
            pushAside(asideTask.name, <TaskDetail task={asideTask} />)
        }
    }, [currentTeamspaceId])

    useEffect(() => {
        if (showCreateModal || !asideTask) {
            replaceAside("New Task", <TaskNewForm onSuccess={viewTaskEvent} />)
            return
        }
        replaceAside(asideTask.name, <TaskDetail task={asideTask} />)
    }, [asideTask, showCreateModal])

    useEffect(() => {
        return () => closeAside()
    }, [])

    const onDeleteTask = useCallback((task: Task) => {
        if (!currentTeamspaceId) return
        void deleteTask(currentTeamspaceId, task.projectId, task.id)
    }, [currentTeamspaceId, deleteTask])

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

            {pageLoading && <TasksEmptyState type="loading" />}
            {pageError && <TasksEmptyState type="error" message={pageError} />}
            {!pageLoading && !pageError && allFilteredTasks.length === 0 && (
                <TasksEmptyState type="empty" />
            )}

            {!pageLoading && !pageError && groupedFilteredTasks.map(group => (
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
