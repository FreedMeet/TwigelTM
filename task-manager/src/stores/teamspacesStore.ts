import {create} from 'zustand'
import {devtools, persist} from 'zustand/middleware'
import {ApiException} from '../helpers/api.ts'
import {teamspacesApi} from '../api/teamspaces.ts'
import type {CreateTeamspaceDto, UpdateTeamspaceDto} from '@shared/schemas/teamspace.schemas.ts'
import type {TeamspaceFullDto} from "@shared/schemas/response.schemas.ts";

interface TeamspacesState {
    teamspaces: TeamspaceFullDto[]
    teamspacesMap: Record<number, TeamspaceFullDto>
    currentTeamspaceId: number | null

    loading: boolean
    error: string | null

    fetchTeamspaces: () => Promise<void>
    fetchTeamspaceById: (teamspaceId: number) => Promise<void>
    createTeamspace: (dto: CreateTeamspaceDto) => Promise<TeamspaceFullDto | null>
    updateTeamspace: (teamspaceId: number, dto: UpdateTeamspaceDto) => Promise<TeamspaceFullDto | null>
    deleteTeamspace: (teamspaceId: number) => Promise<boolean>

    setCurrentTeamspaceId: (id: number) => void
    getCurrentTeamspaceId: () => number
    getCurrentTeamspace: () => TeamspaceFullDto | undefined
}

const STORAGE_KEY = 'teamspaces-current-v1'

export const useTeamspacesStore = create<TeamspacesState>()(
    devtools(
        persist(
            (set, get) => ({
                teamspaces: [],
                teamspacesMap: {},
                currentTeamspaceId: null,

                loading: false,
                error: null,

                fetchTeamspaces: async () => {
                    set({loading: true, error: null})

                    try {
                        const data = await teamspacesApi.getAll()

                        const map = data.reduce<Record<number, TeamspaceFullDto>>((acc, ts) => {
                            acc[ts.id] = ts
                            return acc
                        }, {})

                        set(state => ({
                            teamspaces: data,
                            teamspacesMap: map,
                            loading: false,
                            currentTeamspaceId:
                                state.currentTeamspaceId && map[state.currentTeamspaceId]
                                    ? state.currentTeamspaceId
                                    : data[0].id,
                        }))
                    } catch (err) {
                        const errorMessage = err instanceof ApiException
                            ? err.message
                            : 'Failed to load teamspaces'

                        set({error: errorMessage, loading: false})
                    }
                },

                fetchTeamspaceById: async (teamspaceId) => {
                    const {teamspacesMap} = get()

                    if (teamspacesMap[teamspaceId]) {
                        set({currentTeamspaceId: teamspaceId})
                        return
                    }

                    set({loading: true, error: null})

                    try {
                        const teamspace = await teamspacesApi.getById(teamspaceId)

                        set(state => ({
                            currentTeamspaceId: teamspace.id,
                            teamspacesMap: {...state.teamspacesMap, [teamspace.id]: teamspace},
                            loading: false,
                        }))
                    } catch (err) {
                        const errorMessage = err instanceof ApiException
                            ? err.message
                            : 'Failed to load teamspace'

                        set({error: errorMessage, loading: false})
                    }
                },

                createTeamspace: async (dto) => {
                    set({loading: true, error: null})

                    try {
                        const teamspace = await teamspacesApi.create(dto)

                        set(state => ({
                            teamspaces: [...state.teamspaces, teamspace],
                            teamspacesMap: {...state.teamspacesMap, [teamspace.id]: teamspace},
                            currentTeamspaceId: teamspace.id,
                            loading: false,
                        }))

                        return teamspace
                    } catch (err) {
                        const errorMessage = err instanceof ApiException
                            ? err.message
                            : 'Failed to create teamspace'

                        set({error: errorMessage, loading: false})
                        return null
                    }
                },

                updateTeamspace: async (teamspaceId, dto) => {
                    set({loading: true, error: null})

                    try {
                        const teamspace = await teamspacesApi.update(teamspaceId, dto)

                        set(state => ({
                            teamspaces: state.teamspaces.map(ts =>
                                ts.id === teamspaceId ? teamspace : ts
                            ),
                            teamspacesMap: {...state.teamspacesMap, [teamspace.id]: teamspace},
                            loading: false,
                        }))

                        return teamspace
                    } catch (err) {
                        const errorMessage = err instanceof ApiException
                            ? err.message
                            : 'Failed to update teamspace'

                        set({error: errorMessage, loading: false})
                        return null
                    }
                },

                deleteTeamspace: async (teamspaceId) => {
                    set({loading: true, error: null})

                    try {
                        await teamspacesApi.delete(teamspaceId)

                        set(state => {
                            const newTeamspaces = state.teamspaces.filter(
                                ts => ts.id !== teamspaceId
                            )
                            // eslint-disable-next-line @typescript-eslint/no-unused-vars
                            const {[teamspaceId]: _, ...newMap} = state.teamspacesMap

                            return {
                                teamspaces: newTeamspaces,
                                teamspacesMap: newMap,
                                currentTeamspaceId: state.currentTeamspaceId === teamspaceId
                                    ? newTeamspaces[0].id
                                    : state.currentTeamspaceId,
                                loading: false,
                            }
                        })

                        return true
                    } catch (err) {
                        const errorMessage = err instanceof ApiException
                            ? err.message
                            : 'Failed to delete teamspace'

                        set({error: errorMessage, loading: false})
                        return false
                    }
                },

                setCurrentTeamspaceId: (id: number) => set({currentTeamspaceId: id}),

                getCurrentTeamspaceId: () => {
                    const id = get().currentTeamspaceId
                    if (id === null) throw new Error('currentTeamspaceId accessed before fetch')
                    return id
                },

                getCurrentTeamspace: () => {
                    const {currentTeamspaceId, teamspacesMap} = get()
                    return currentTeamspaceId ? teamspacesMap[currentTeamspaceId] : undefined
                },
            }),
            {
                name: STORAGE_KEY,
                partialize: (state) => ({
                    currentTeamspaceId: state.currentTeamspaceId,
                }),
            }
        ),
        {name: 'TeamspacesStore'}
    )
)
