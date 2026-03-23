import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ApiException } from "../helpers/api.ts";
import { projectsApi } from "../api/projects.ts";
import type { ProjectWithDetails as Project } from '@shared/types/models.ts';
import type { CreateProjectDto, UpdateProjectDto } from '@shared/schemas/project.schemas.ts';
import type { AddProjectMemberDto, UpdateProjectMemberDto } from '@shared/schemas/projectMember.schemas.ts'
type ProjectMember = Project['members'][number]

interface ProjectsState {
    projects: Project[];
    projectsMap: Record<string, Project>;

    currentProject: Project | null;

    loading: boolean;
    error: string | null;

    fetchProjects: (teamspaceId: number, memberOnly?: boolean) => Promise<void>;
    fetchProjectById: (teamspaceId: number, projectId: number) => Promise<void>;
    refreshProject: (teamspaceId: number, projectId: number) => Promise<void>;
    createProject: (teamspaceId: number, dto: CreateProjectDto) => Promise<Project | null>;
    updateProject: (teamspaceId: number, projectId: number, dto: UpdateProjectDto) => Promise<Project | null>;
    deleteProject: (teamspaceId: number, projectId: number) => Promise<boolean>;
    clearCurrentProject: () => void;

    addMember: (teamspaceId: number, projectId: number, dto: AddProjectMemberDto) => Promise<ProjectMember | null>;
    removeMember: (teamspaceId: number, projectId: number, userId: number) => Promise<boolean>;
    updateMember: (teamspaceId: number, projectId: number, userId: number, dto: UpdateProjectMemberDto) => Promise<ProjectMember | null>;
}

const patchProjectMembers = (
    state: ProjectsState,
    projectId: number,
    updater: (members: ProjectMember[]) => ProjectMember[]
): Partial<ProjectsState> => {
    const patch = (project: Project): Project => ({
        ...project,
        members: updater(project.members ?? []),
    });

    return {
        projects: state.projects.map(p => p.id === projectId ? patch(p) : p),
        projectsMap: {
            ...state.projectsMap,
            ...(state.projectsMap[projectId]
                ? { [projectId]: patch(state.projectsMap[projectId]) }
                : {}),
        },
        currentProject: state.currentProject?.id === projectId
            ? patch(state.currentProject)
            : state.currentProject,
    };
};

export const useProjectsStore = create<ProjectsState>()(
    devtools((set, get) => ({
        projects: [],
        projectsMap: {},
        currentProject: null,
        loading: false,
        error: null,

        fetchProjects: async (teamspaceId, memberOnly = false) => {
            set({ loading: true, error: null });
            try {
                const data = await projectsApi.getAll(teamspaceId, memberOnly);
                const map = data.reduce<Record<string, Project>>((acc, p) => {
                    acc[p.id] = p;
                    return acc;
                }, {});
                set({ projects: data, projectsMap: map, loading: false });
            } catch (err) {
                set({ error: err instanceof ApiException ? err.message : 'Failed to load projects', loading: false });
            }
        },

        fetchProjectById: async (teamspaceId, projectId) => {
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
                set({ error: err instanceof ApiException ? err.message : 'Failed to load project', loading: false });
            }
        },

        refreshProject: async (teamspaceId, projectId) => {
            try {
                const project = await projectsApi.getById(teamspaceId, projectId);
                set(state => ({
                    currentProject: project,
                    projects: state.projects.map(p => p.id === projectId ? project : p),
                    projectsMap: { ...state.projectsMap, [project.id]: project },
                }));
            } catch (_) { }
        },

        createProject: async (teamspaceId, dto) => {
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
                set({ error: err instanceof ApiException ? err.message : 'Failed to create project', loading: false });
                return null;
            }
        },

        updateProject: async (teamspaceId, projectId, dto) => {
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
                set({ error: err instanceof ApiException ? err.message : 'Failed to update project', loading: false });
                return null;
            }
        },

        deleteProject: async (teamspaceId, projectId) => {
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
                set({ error: err instanceof ApiException ? err.message : 'Failed to delete project', loading: false });
                return false;
            }
        },

        clearCurrentProject: () => set({ currentProject: null }),

        addMember: async (teamspaceId, projectId, dto) => {
            try {
                const member = await projectsApi.addMember(teamspaceId, projectId, dto);
                set(state => patchProjectMembers(state, projectId, members => [...members, member]));
                return member;
            } catch (err) {
                set({ error: err instanceof ApiException ? err.message : 'Failed to add member' });
                return null;
            }
        },

        removeMember: async (teamspaceId, projectId, userId) => {
            try {
                await projectsApi.removeMember(teamspaceId, projectId, userId);
                set(state => patchProjectMembers(state, projectId, members =>
                    members.filter(m => m.userId !== userId)
                ));
                return true;
            } catch (err) {
                set({ error: err instanceof ApiException ? err.message : 'Failed to remove member' });
                return false;
            }
        },

        updateMember: async (teamspaceId, projectId, userId, dto) => {
            try {
                const member = await projectsApi.updateMember(teamspaceId, projectId, userId, dto);
                set(state => patchProjectMembers(state, projectId, members =>
                    members.map(m => m.userId === userId ? member : m)
                ));
                return member;
            } catch (err) {
                set({ error: err instanceof ApiException ? err.message : 'Failed to update member' });
                return null;
            }
        },
    }))
);
