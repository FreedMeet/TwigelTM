import {create} from 'zustand'
import {devtools} from 'zustand/middleware'
import {tasksApi} from '../api/tasks'
import {ApiException} from '../helpers/api'
import type {CreateTaskDto, UpdateTaskDto} from '@shared/schemas/task.schemas'
import type {TaskFullDto} from "@shared/schemas/response.schemas.ts";

interface TasksState {
    tasks: TaskFullDto[]
    tasksMap: Record<number, TaskFullDto>
    tasksByProject: Record<number, TaskFullDto[]>
    currentTask: TaskFullDto | null

    loading: boolean
    error: string | null

    fetchTasks: (teamspaceId: number, projectId: number) => Promise<void>
    fetchAllTasks: (teamspaceId: number) => Promise<void>
    fetchTaskById: (teamspaceId: number, projectId: number, taskId: number) => Promise<void>
    refreshTask: (teamspaceId: number, projectId: number, taskId: number) => Promise<void>
    createTask: (teamspaceId: number, projectId: number,
                 dto: CreateTaskDto) => Promise<TaskFullDto | null>
    updateTask: (teamspaceId: number, projectId: number,
                 taskId: number, dto: UpdateTaskDto) => Promise<TaskFullDto | null>
    deleteTask: (teamspaceId: number, projectId: number, taskId: number) => Promise<boolean>

    clearTasks: () => void
    clearCurrentTask: () => void
}

export const useTasksStore = create<TasksState>()(
    devtools((set, get) => ({
        tasks: [],
        tasksByProject: {},
        tasksMap: {},
        currentTask: null,

        loading: false,
        error: null,

        fetchTasks: async (teamspaceId, projectId) => {
            set({loading: true, error: null})

            try {
                const data = await tasksApi.getAll(teamspaceId, projectId)

                const map = data.reduce<Record<number, TaskFullDto>>((acc, task) => {
                    acc[task.id] = task
                    return acc
                }, {})

                set(state => ({
                    tasksByProject: {...state.tasksByProject, [projectId]: data},
                    tasks: data,
                    tasksMap: {...state.tasksMap, ...map},
                    loading: false
                }))
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load tasks'

                set({error: errorMessage, loading: false})
            }
        },

        fetchAllTasks: async (teamspaceId: number) => {
            set({loading: true, error: null})
            try {
                const data = await tasksApi.getAllByTeamspace(teamspaceId)
                const map = data.reduce<Record<number, TaskFullDto>>((acc, task) => {
                    acc[task.id] = task
                    return acc
                }, {})
                set({
                    tasks: data,
                    tasksByProject: data.reduce<Record<number, TaskFullDto[]>>((acc, task) => {
                        if (task.projectId) {
                            acc[task.projectId] = [...(acc[task.projectId] ?? []), task]
                        }
                        return acc
                    }, {}),
                    tasksMap: map,
                    loading: false
                })
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load tasks'
                set({error: errorMessage, loading: false})
            }
        },

        refreshTask: async (teamspaceId: number, projectId: number, taskId: number) => {
            try {
                const task = await tasksApi.getById(teamspaceId, projectId, taskId)
                set(state => ({
                    currentTask: state.currentTask?.id === taskId ? task : state.currentTask,
                    tasks: state.tasks.map(t => t.id === taskId ? task : t),
                    tasksByProject: {
                        ...state.tasksByProject,
                        [projectId]: (state.tasksByProject[projectId] ?? [])
                            .map(t => t.id === taskId ? task : t),
                    },
                    tasksMap: {...state.tasksMap, [task.id]: task},
                }))
            } catch {
                //ignore
            }
        },

        fetchTaskById: async (teamspaceId, projectId, taskId) => {
            const {tasksMap} = get()

            if (tasksMap[taskId]) {
                set({currentTask: tasksMap[taskId]})
                return
            }

            set({loading: true, error: null})

            try {
                const task = await tasksApi.getById(teamspaceId, projectId, taskId)

                set(state => ({
                    currentTask: task,
                    tasksMap: {...state.tasksMap, [task.id]: task},
                    loading: false,
                }))
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load task'

                set({error: errorMessage, loading: false})
            }
        },

        createTask: async (teamspaceId, projectId, dto) => {
            set({loading: true, error: null})

            try {
                const task = await tasksApi.create(teamspaceId, projectId, dto)

                set(state => ({
                    tasks: [...state.tasks, task],
                    tasksByProject: {
                        ...state.tasksByProject,
                        [projectId]: [...(state.tasksByProject[projectId] ?? []), task],
                    },
                    tasksMap: {...state.tasksMap, [task.id]: task},
                    loading: false,
                }))

                return task
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to create task'

                set({error: errorMessage, loading: false})
                return null
            }
        },

        updateTask: async (teamspaceId, projectId, taskId, dto) => {
            set({loading: true, error: null})

            try {
                const task = await tasksApi.update(teamspaceId, projectId, taskId, dto)

                set(state => ({
                    tasks: state.tasks.map(t => t.id === taskId ? task : t),
                    tasksByProject: {
                        ...state.tasksByProject,
                        [projectId]: (state.tasksByProject[projectId] ?? [])
                            .map(t => t.id === taskId ? task : t),
                    },
                    tasksMap: {...state.tasksMap, [task.id]: task},
                    currentTask: state.currentTask?.id === taskId ? task : state.currentTask,
                    loading: false,
                }))

                return task
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to update task'

                set({error: errorMessage, loading: false})
                return null
            }
        },

        deleteTask: async (teamspaceId, projectId, taskId) => {
            set({loading: true, error: null})

            try {
                await tasksApi.delete(teamspaceId, projectId, taskId)

                set(state => ({
                    tasks: state.tasks.filter(t => t.id !== taskId),
                    tasksByProject: {
                        ...state.tasksByProject,
                        [projectId]: (state.tasksByProject[projectId] ?? [])
                            .filter(t => t.id !== taskId),
                    },
                    tasksMap: Object.fromEntries(
                        Object.entries(state.tasksMap).filter(([key]) => key !== String(taskId))
                    ),
                    currentTask: state.currentTask?.id === taskId ? null : state.currentTask,
                    loading: false,
                }))

                return true
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to delete task'

                set({error: errorMessage, loading: false})
                return false
            }
        },

        clearTasks: () => set({
            tasks: [],
            tasksByProject: {},
            tasksMap: {},
            currentTask: null
        }),
        clearCurrentTask: () => set({currentTask: null}),
    }))
)
