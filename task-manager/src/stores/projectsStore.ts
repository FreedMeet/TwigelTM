import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ApiException } from "../helpers/api.ts";
import { projectsApi } from "../api/projects.ts";
import type { ProjectWithDetails as Project } from '@shared/types/models.ts';
import type { CreateProjectDto, UpdateProjectDto } from '@shared/schemas/project.schemas.ts';

interface ProjectsState {
    projects: Project[];
    projectsMap: Record<string, Project>;

    currentProject: Project | null;

    loading: boolean;
    error: string | null;

    fetchProjects: (teamspaceId: number) => Promise<void>;
    fetchProjectById: (teamspaceId: number, projectId: number) => Promise<void>;
    refreshProject: (teamspaceId: number, projectId: number) => Promise<void>
    createProject: (teamspaceId: number, dto: CreateProjectDto) => Promise<Project | null>;
    updateProject: (teamspaceId: number, projectId: number, dto: UpdateProjectDto) => Promise<Project | null>;
    deleteProject: (teamspaceId: number, projectId: number) => Promise<boolean>;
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
            set({ loading: true, error: null });

            try {
                const data = await projectsApi.getAll(teamspaceId);

                const map = data.reduce<Record<string, Project>>((acc, project) => {
                    acc[project.id] = project;
                    return acc;
                }, {});

                set({ projects: data, projectsMap: map, loading: false });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load projects';

                set({ error: errorMessage, loading: false });
            }
        },

        fetchProjectById: async (teamspaceId: number, projectId: number) => {
            const { projectsMap } = get();

            if (projectsMap[projectId]) {
                set({ currentProject: projectsMap[projectId] });
                return;
            }

            set({ loading: true, error: null });

            try {
                const project = await projectsApi.getById(teamspaceId, projectId);

                set(state => ({
                    currentProject: project,
                    projectsMap: { ...state.projectsMap, [project.id]: project },
                    loading: false,
                }));
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load project';

                set({ error: errorMessage, loading: false });
            }
        },

        refreshProject: async (teamspaceId: number, projectId: number) => {
            try {
                const project = await projectsApi.getById(teamspaceId, projectId)
                set(state => ({
                    currentProject: project,
                    projects: state.projects.map(p => p.id === projectId ? project : p),
                    projectsMap: { ...state.projectsMap, [project.id]: project },
                }))
            } catch (err) { }
        },

        createProject: async (teamspaceId: number, dto: CreateProjectDto) => {
            set({ loading: true, error: null });

            try {
                const project = await projectsApi.create(teamspaceId, dto);

                set(state => ({
                    projects: [...state.projects, project],
                    projectsMap: { ...state.projectsMap, [project.id]: project },
                    loading: false,
                }));

                return project;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to create project';

                set({ error: errorMessage, loading: false });
                return null;
            }
        },

        updateProject: async (teamspaceId: number, projectId: number, dto: UpdateProjectDto) => {
            set({ loading: true, error: null });

            try {
                const project = await projectsApi.update(teamspaceId, projectId, dto);

                set(state => ({
                    projects: state.projects.map(p => p.id === projectId ? project : p),
                    projectsMap: { ...state.projectsMap, [project.id]: project },
                    currentProject: state.currentProject?.id === projectId ? project : state.currentProject,
                    loading: false,
                }));

                return project;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to update project';

                set({ error: errorMessage, loading: false });
                return null;
            }
        },

        deleteProject: async (teamspaceId: number, projectId: number) => {
            set({ loading: true, error: null });

            try {
                await projectsApi.delete(teamspaceId, projectId);

                set(state => ({
                    projects: state.projects.filter(p => p.id !== projectId),
                    projectsMap: Object.fromEntries(
                        Object.entries(state.projectsMap).filter(([key]) => key !== String(projectId))
                    ),
                    currentProject: state.currentProject?.id === projectId ? null : state.currentProject,
                    loading: false,
                }));

                return true;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to delete project';

                set({ error: errorMessage, loading: false });
                return false;
            }
        },

        clearCurrentProject: () => {
            set({ currentProject: null });
        },
    }))
);
