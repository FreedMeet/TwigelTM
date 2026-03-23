import { useEffect, useMemo, useState, useCallback } from "react"
import { useParams } from "react-router-dom"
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

export const TasksPage = () => {
    const { projectId } = useParams<{ projectId: string }>()

    const { tasks, loading, error, fetchTasks, deleteTask } = useTasksStore()
    const { currentProject, fetchProjectById } = useProjectsStore()
    const { currentTeamspaceId } = useTeamspacesStore()
    const { viewMode, setViewMode } = useUiStore()
    const { pushAside, replaceAside, closeAside } = useAsideStore()

    const [viewingTaskId, setViewingTaskId] = useState<number | null>(null)
    const [showCreateModal, setShowCreateModal] = useState(false)

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all")
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all")
    const [sortBy, setSortBy] = useState<SortByEnum>("priority")

    const filteredTasks = useMemo(() => {
        return filterAndSortItems(tasks, taskConfig, {
            searchQuery,
            status: statusFilter,
            priority: priorityFilter,
            sortBy,
        })
    }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy])

    const viewingTask = useMemo(
        () => tasks.find(t => t.id === viewingTaskId) ?? null,
        [tasks, viewingTaskId]
    )

    const asideTask = useMemo(
        () => viewingTask ?? filteredTasks[0] ?? null,
        [viewingTask, filteredTasks]
    )

    const viewTaskEvent = useCallback((task: Task) => {
        setShowCreateModal(false)
        setViewingTaskId(task.id)
    }, [])

    useEffect(() => {
        if (!currentTeamspaceId || !projectId) return
        void fetchTasks(currentTeamspaceId, Number(projectId))
        void fetchProjectById(currentTeamspaceId, Number(projectId))
    }, [projectId, currentTeamspaceId])

    useEffect(() => {
        closeAside()
        if (!asideTask) {
            pushAside("New Task", <TaskNewForm projectId={Number(projectId)} onSuccess={viewTaskEvent} />)
        } else {
            pushAside(asideTask.name, <TaskDetail task={asideTask} />)
        }
    }, [projectId, currentTeamspaceId])

    useEffect(() => {
        if (showCreateModal || !asideTask) {
            replaceAside("New Task", <TaskNewForm projectId={Number(projectId)} onSuccess={viewTaskEvent} />)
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
                title={`Tasks of ${currentProject?.name ?? ""}`}
                filteredCount={filteredTasks.length}
                totalCount={tasks.length}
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
            {!loading && !error && filteredTasks.length === 0 && (
                <TasksEmptyState type="empty" />
            )}

            {!loading && !error && (
                <div className={`twg-task-${viewMode}`}>
                    {filteredTasks.map(task => (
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
            )}

            {viewMode === 'grid' && (
                <SlidePanel
                    isOpen={!!viewingTask || showCreateModal}
                    onClose={closePanel}
                    title={showCreateModal ? "New Task" : "Task Details"}
                >
                    {showCreateModal && projectId && (
                        <TaskNewForm
                            projectId={Number(projectId)}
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
