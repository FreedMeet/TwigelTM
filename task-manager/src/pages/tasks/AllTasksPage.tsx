import {useEffect, useMemo, useState} from "react"
import {useTasksStore} from "../../stores/tasksStore.ts"
import {useProjectsStore} from "../../stores/projectsStore.ts"
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts"
import {ProjectTask} from "../projects/components/ProjectTask.tsx"
import {TasksEmptyState} from "./components/TasksEmptyState.tsx"
import {TaskDetail} from "./components/TaskDetail.tsx"
import {TaskEditForm} from "./components/TaskEditForm.tsx"
import {Filters} from "../../components/Filters.tsx"
import {Header} from "../../components/Header.tsx"
import SlidePanel from "../../layouts/SlidePanel.tsx"
import {filterAndSortItems} from "../../utils/filterAndSort.ts"
import {taskConfig} from "../../lib/filtersConfigs.ts"
import {formatDate} from "../../utils/formatDate.ts"
import type {Task} from "../../types/task.ts"
import type {Project} from "../../types/project.ts"
import type {Priority, SortByEnum, Status} from "../../types/enums.ts"
import {useCommentsStore} from "../../stores/commentsStore.ts";
import {useUiStore} from "../../stores/uiStore.ts";

export const AllTasksPage = () => {
    const {fetchProjects} = useProjectsStore()
    const {currentTeamspaceId} = useTeamspacesStore()

    const {viewMode, setViewMode} = useUiStore();

    const [viewingTask, setViewingTask] = useState<Task | null>(null)
    const [editingTask, setEditingTask] = useState<Task | null>(null)

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all")
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all")
    const [sortBy, setSortBy] = useState<SortByEnum>("priority")

    const [groupedTasks, setGroupedTasks] = useState<{ project: Project; tasks: Task[] }[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const {comments} = useCommentsStore()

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
        setViewingTask(null)
        setEditingTask(null)
    }

    const panelTitle = editingTask ? editingTask.name : "Task Details"

    return (
        <div className="twg-task-manager">
            <Header
                title="All Tasks"
                filteredCount={allFilteredTasks.length}
                totalCount={allTasks.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode} onCreateClick={function (): void {
                throw new Error("Function not implemented.")
            }}/>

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

            {!loading && !error && groupedFilteredTasks.map(group => (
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
                                onViewTask={setViewingTask}
                                onEditTask={setEditingTask}
                                onDeleteTask={onDeleteTask}
                            />
                        ))}
                    </div>
                </div>
            ))}

            <SlidePanel
                isOpen={!!viewingTask || !!editingTask}
                onClose={closePanel}
                title={panelTitle}
                width="xl"
            >
                {editingTask ? (
                    <TaskEditForm
                        task={editingTask}
                        projectId={editingTask.projectId}
                        onSuccess={closePanel}
                        onCancel={closePanel}
                    />
                ) : viewingTask && (
                    <TaskDetail
                        task={viewingTask}
                        comments={comments}
                    />
                )}
            </SlidePanel>
        </div>
    )
}