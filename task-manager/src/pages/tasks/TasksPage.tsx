import {useEffect, useMemo, useState} from "react"
import {useParams} from "react-router-dom"
import {useTasksStore} from "../../stores/tasksStore.ts"
import {useProjectsStore} from "../../stores/projectsStore.ts"
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts"
import {ProjectTask} from "../projects/components/ProjectTask.tsx"
import {TasksEmptyState} from "./components/TasksEmptyState.tsx"
import {TaskDetail} from "./components/TaskDetail.tsx"
import {TaskEditForm} from "./components/TaskEditForm.tsx"
import {TaskNewForm} from "./components/TaskNewForm.tsx"
import {Filters} from "../../components/Filters.tsx"
import {Header} from "../../components/Header.tsx"
import SlidePanel from "../../layouts/SlidePanel.tsx"
import {filterAndSortItems} from "../../utils/filterAndSort.ts"
import {taskConfig} from "../../lib/filtersConfigs.ts"
import {formatDate} from "../../utils/formatDate.ts"
import type {Task} from "../../types/task.ts"
import type {Priority, SortByEnum, Status} from "../../types/enums.ts"
import {useCommentsStore} from "../../stores/commentsStore.ts";
import {useUiStore} from "../../stores/uiStore.ts";

export const TasksPage = () => {
    const {projectId} = useParams<{ projectId: string }>()

    const {tasks, loading, error, fetchTasks, deleteTask} = useTasksStore()
    const {currentProject, fetchProjectById} = useProjectsStore()
    const {currentTeamspaceId} = useTeamspacesStore()
    const {viewMode, setViewMode} = useUiStore();


    const [viewingTask, setViewingTask] = useState<Task | null>(null)
    const [editingTask, setEditingTask] = useState<Task | null>(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all")
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all")
    const [sortBy, setSortBy] = useState<SortByEnum>("priority")

    const {comments} = useCommentsStore()

    useEffect(() => {
        if (!currentTeamspaceId || !projectId) return
        void fetchTasks(currentTeamspaceId, Number(projectId))
        void fetchProjectById(currentTeamspaceId, Number(projectId))
    }, [projectId, currentTeamspaceId, fetchTasks, fetchProjectById])

    const filteredTasks = useMemo(() => {
        return filterAndSortItems(tasks, taskConfig, {
            searchQuery,
            status: statusFilter,
            priority: priorityFilter,
            sortBy,
        })
    }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy])

    const onDeleteTask = (task: Task) => {
        if (currentTeamspaceId) {
            void deleteTask(currentTeamspaceId, task.projectId, task.id)
        }
    }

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
                title={`Tasks of ${currentProject?.name ?? ""}`}
                filteredCount={filteredTasks.length}
                totalCount={tasks.length}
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
            {!loading && !error && filteredTasks.length === 0 && (
                <TasksEmptyState type="empty"/>
            )}

            {!loading && !error && (
                <div className={`twg-task-${viewMode}`}>
                    {filteredTasks.map(task => (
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
            )}

            <SlidePanel
                isOpen={!!viewingTask || !!editingTask || isCreateOpen}
                onClose={closePanel}
                title={panelTitle}
                width="xl"
            >
                {isCreateOpen && projectId ? (
                    <TaskNewForm
                        projectId={projectId}
                        onSuccess={closePanel}
                        onClose={closePanel}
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
                        comments={comments}
                    />
                )}
            </SlidePanel>
        </div>
    )
}