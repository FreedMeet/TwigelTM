import {create} from 'zustand'
import {devtools} from 'zustand/middleware'

import type {Task} from '../types/task'

import {
    tasksApi,
    type CreateTaskDTO,
    type UpdateTaskDTO,
} from '../api/tasks'

import {ApiException} from '../helpers/api'

interface TasksState {
    tasks: Task[]
    tasksMap: Record<number, Task>
    currentTask: Task | null

    loading: boolean
    error: string | null

    fetchTasks: (
        teamspaceId: number,
        projectId: number
    ) => Promise<void>

    fetchTaskById: (
        teamspaceId: number,
        projectId: number,
        taskId: number
    ) => Promise<void>

    createTask: (
        teamspaceId: number,
        projectId: number,
        data: CreateTaskDTO
    ) => Promise<void>

    updateTask: (
        teamspaceId: number,
        projectId: number,
        taskId: number,
        data: UpdateTaskDTO
    ) => Promise<void>

    deleteTask: (
        teamspaceId: number,
        projectId: number,
        taskId: number
    ) => Promise<void>

    clearTasks: () => void
    clearCurrentTask: () => void
}

export const useTasksStore = create<TasksState>()(
    devtools((set, get) => ({

        tasks: [],
        tasksMap: {},
        currentTask: null,

        loading: false,
        error: null,

        fetchTasks: async (teamspaceId, projectId) => {
            set({loading: true, error: null})

            try {
                const data = await tasksApi.getAll(
                    teamspaceId,
                    projectId
                )

                const map = data.reduce<Record<number, Task>>(
                    (acc, task) => {
                        acc[task.id] = task
                        return acc
                    },
                    {}
                )

                set({
                    tasks: data,
                    tasksMap: map,
                    loading: false,
                })

            } catch (err) {

                const errorMessage =
                    err instanceof ApiException
                        ? err.message
                        : 'Failed to load tasks'

                set({
                    error: errorMessage,
                    loading: false,
                })
            }
        },

        fetchTaskById: async (
            teamspaceId,
            projectId,
            taskId
        ) => {

            const {tasksMap} = get()

            if (tasksMap[taskId]) {
                set({currentTask: tasksMap[taskId]})
                return
            }

            set({loading: true, error: null})

            try {

                const task = await tasksApi.getById(
                    teamspaceId,
                    projectId,
                    taskId
                )

                set(state => ({
                    currentTask: task,
                    tasksMap: {
                        ...state.tasksMap,
                        [task.id]: task,
                    },
                    loading: false,
                }))

            } catch (err) {

                const errorMessage =
                    err instanceof ApiException
                        ? err.message
                        : 'Failed to load task'

                set({
                    error: errorMessage,
                    loading: false,
                })
            }
        },

        createTask: async (
            teamspaceId,
            projectId,
            data
        ) => {

            set({loading: true, error: null})

            try {

                const newTask = await tasksApi.create(
                    teamspaceId,
                    projectId,
                    data
                )

                set(state => ({
                    tasks: [...state.tasks, newTask],
                    tasksMap: {
                        ...state.tasksMap,
                        [newTask.id]: newTask,
                    },
                    loading: false,
                }))

            } catch (err) {

                const errorMessage =
                    err instanceof ApiException
                        ? err.message
                        : 'Failed to create task'

                set({
                    error: errorMessage,
                    loading: false,
                })

                throw err
            }
        },

        updateTask: async (
            teamspaceId,
            projectId,
            taskId,
            data
        ) => {

            set({loading: true, error: null})

            try {

                const updatedTask = await tasksApi.update(
                    teamspaceId,
                    projectId,
                    taskId,
                    data
                )

                set(state => ({
                    tasks: state.tasks.map(task =>
                        task.id === taskId
                            ? updatedTask
                            : task
                    ),

                    tasksMap: {
                        ...state.tasksMap,
                        [updatedTask.id]: updatedTask,
                    },

                    currentTask:
                        state.currentTask?.id === taskId
                            ? updatedTask
                            : state.currentTask,

                    loading: false,
                }))

            } catch (err) {

                const errorMessage =
                    err instanceof ApiException
                        ? err.message
                        : 'Failed to update task'

                set({
                    error: errorMessage,
                    loading: false,
                })

                throw err
            }
        },

        deleteTask: async (
            teamspaceId,
            projectId,
            taskId
        ) => {

            set({loading: true, error: null})

            try {

                await tasksApi.delete(
                    teamspaceId,
                    projectId,
                    taskId
                )

                set(state => {

                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                    const {[taskId]: reset, ...rest} =
                        state.tasksMap

                    return {
                        tasks: state.tasks.filter(
                            t => t.id !== taskId
                        ),

                        tasksMap: rest,

                        currentTask:
                            state.currentTask?.id === taskId
                                ? null
                                : state.currentTask,

                        loading: false,
                    }
                })

            } catch (err) {

                const errorMessage =
                    err instanceof ApiException
                        ? err.message
                        : 'Failed to delete task'

                set({
                    error: errorMessage,
                    loading: false,
                })

                throw err
            }
        },

        clearTasks: () =>
            set({
                tasks: [],
                tasksMap: {},
                currentTask: null,
            }),

        clearCurrentTask: () =>
            set({currentTask: null}),

    }))
)
