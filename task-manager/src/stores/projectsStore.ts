import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import type {Project} from "../types/project.ts";
import {ApiException} from "../helpers/api.ts";
import {projectsApi} from "../api/projects.ts";

interface ProjectsState {
    projects: Project[];
    projectsMap: Record<string, Project>;

    currentProject: Project | null;

    loading: boolean;
    error: string | null;

    fetchProjects: (teamspaceId: number) => Promise<void>;
    fetchProjectById: (teamspaceId: number, projectId: number) => Promise<void>;
    clearCurrentProject: () => void;
}


export const useProjectsStore = create<ProjectsState>()(
    devtools((set, get) => ({
        projects: [],
        projectsMap: {},
        currentProject: null,

        loading: false,
        error: null,

        fetchProjects: async (teamspaceId: number) => {
            set({loading: true, error: null});

            try {
                const data = await projectsApi.getAll(teamspaceId);

                const map = data.reduce<Record<string, Project>>((acc, project) => {
                    acc[project.id] = project;
                    return acc;
                }, {});

                set({
                    projects: data,
                    projectsMap: map,
                    loading: false,
                });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load projects';

                set({
                    error: errorMessage,
                    loading: false,
                });
            }
        },

        fetchProjectById: async (teamspaceId: number, projectId: number) => {
            const {projectsMap} = get();

            if (projectsMap[projectId]) {
                set({currentProject: projectsMap[projectId]});
                return;
            }

            set({loading: true, error: null});

            try {
                const project = await projectsApi.getById(teamspaceId, projectId);

                set(state => ({
                    currentProject: project,
                    projectsMap: {
                        ...state.projectsMap,
                        [project.id]: project,
                    },
                    loading: false,
                }));
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load project';

                set({
                    error: errorMessage,
                    loading: false,
                });
            }
        },

        clearCurrentProject: () => {
            set({currentProject: null});
        },
    }))
);
