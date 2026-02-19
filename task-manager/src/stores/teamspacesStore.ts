import {create} from "zustand";
import {persist} from "zustand/middleware";
import type {Teamspace} from "../types/teamspace";
import {ApiException} from "../helpers/api.ts";
import {teamspacesApi} from "../api/teamspaces.ts";

interface TeamspacesState {
    teamspaces: Teamspace[];
    currentTeamspaceId: number | null;
    loading: boolean;
    error: string | null;

    setTeamspaces: (teamspaces: Teamspace[]) => void;
    addTeamspace: (teamspace: Teamspace) => void;
    updateTeamspace: (id: number, updates: Partial<Teamspace>) => void;
    removeTeamspace: (id: number) => void;
    setCurrentTeamspace: (id: number | null) => void;

    fetchTeamspaces: () => Promise<void>;

    getCurrentTeamspace: () => Teamspace | undefined;
}

const STORAGE_KEY = "teamspaces-data-v1";

export const useTeamspacesStore = create<TeamspacesState>()(
    persist(
        (set, get) => {
            const initialState: TeamspacesState = {
                teamspaces: [],
                currentTeamspaceId: null,
                loading: false,
                error: null,

                setTeamspaces: (teamspaces) => set({teamspaces}),

                addTeamspace: (teamspace) =>
                    set((state) => ({
                        teamspaces: [...state.teamspaces, teamspace],
                    })),

                updateTeamspace: (id, updates) =>
                    set((state) => ({
                        teamspaces: state.teamspaces.map((ts) =>
                            ts.id === id ? {...ts, ...updates} : ts
                        ),
                    })),

                removeTeamspace: (id) =>
                    set((state) => {
                        const newTeamspaces = state.teamspaces.filter((ts) => ts.id !== id);
                        const wasCurrent = state.currentTeamspaceId === id;

                        return {
                            teamspaces: newTeamspaces,
                            currentTeamspaceId: wasCurrent
                                ? newTeamspaces[0]?.id ?? null
                                : state.currentTeamspaceId,
                        };
                    }),

                setCurrentTeamspace: (id) => set({currentTeamspaceId: id}),

                fetchTeamspaces: async () => {
                    set({loading: true, error: null});

                    try {
                        const data = await teamspacesApi.getAll();

                        set({
                            teamspaces: data,
                            loading: false,
                        });
                    } catch (err) {
                        const errorMessage = err instanceof ApiException
                            ? err.message
                            : 'Failed to load teamspaces';

                        set({
                            error: errorMessage,
                            loading: false,
                        });
                    }
                },

                getCurrentTeamspace: () => {
                    const state = get();
                    return state.teamspaces.find((ts) => ts.id === state.currentTeamspaceId);
                },
            };

            return initialState;
        },
        {
            name: STORAGE_KEY,
            partialize: (state) => ({
                teamspaces: state.teamspaces,
                currentTeamspaceId: state.currentTeamspaceId,
            }),
        }
    )
);