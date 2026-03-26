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
    const { pushAside, replaceRoot, closeAside, isDeep } = useAsideStore()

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

    const asideTask = useMemo(
        () => filteredTasks[0] ?? null,
        [filteredTasks]
    )

    const viewTaskEvent = useCallback((task: Task) => {
        if (viewMode === "list") {
            replaceRoot(task.name, <TaskDetail task={task} />)
        } else {
            pushAside(task.name, <TaskDetail task={task} />)
        }
    }, [viewMode, replaceRoot, pushAside])

    const handleCreateClick = useCallback(() => {
        if (viewMode === "list") {
            replaceRoot("New Task", <TaskNewForm projectId={Number(projectId)} onSuccess={viewTaskEvent} />)
        } else {
            pushAside("New Task", <TaskNewForm projectId={Number(projectId)} onSuccess={viewTaskEvent} />)
        }
    }, [viewMode, replaceRoot, pushAside, viewTaskEvent, projectId])

    useEffect(() => {
        if (!currentTeamspaceId || !projectId) return
        void fetchTasks(currentTeamspaceId, Number(projectId))
        void fetchProjectById(currentTeamspaceId, Number(projectId))
    }, [projectId, currentTeamspaceId, fetchTasks, fetchProjectById])

    useEffect(() => {
        if (viewMode !== "list") {
            return
        }
        if (isDeep) return

        if (asideTask) {
            replaceRoot(asideTask.name, <TaskDetail task={asideTask} />)
        } else {
            replaceRoot("New Task", <TaskNewForm projectId={Number(projectId)} onSuccess={viewTaskEvent} />)
        }
    }, [viewMode, isDeep, asideTask, projectId, currentTeamspaceId, replaceRoot, viewTaskEvent])

    useEffect(() => {
        return () => {
            if (viewMode === "list") closeAside();
        };
    }, [closeAside, viewMode]);


    const onDeleteTask = useCallback((task: Task) => {
        if (!currentTeamspaceId) return
        void deleteTask(currentTeamspaceId, task.projectId, task.id)
    }, [currentTeamspaceId, deleteTask])

    return (
        <div className="twg-task-manager">
            <Header
                title={`Tasks of ${currentProject?.name ?? ""}`}
                filteredCount={filteredTasks.length}
                totalCount={tasks.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={handleCreateClick}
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

            {viewMode === "grid" && <SlidePanel />}
        </div>
    )
}
