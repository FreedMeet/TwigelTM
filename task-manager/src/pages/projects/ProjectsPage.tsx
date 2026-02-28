import {useEffect, useMemo, useState} from "react";
import {useProjectsStore} from "../../stores/projectsStore";
import type {Project} from "../../types/project";
import ProjectsEmptyState from "./components/ProjectsEmptyState";
import ProjectsView from "./components/ProjectsView";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import ProjectEditForm from "./components/ProjectEditForm.tsx";
import {useTasksStore} from "../../stores/tasksStore.ts";
import {Filters} from "../../components/Filters.tsx";
import type {Priority, SortByEnum, Status} from "../../types/enums.ts";
import {filterAndSortItems} from "../../utils/filterAndSort.ts";
import {projectConfig, taskConfig} from "../../lib/filtersConfigs.ts";
import {Header} from "../../components/Header.tsx";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";
import {ProjectNewForm} from "./components/ProjectNewForm.tsx";
import ProjectView from "./components/ProjectViewForm.tsx";
import {useCommentsStore} from "../../stores/commentsStore.ts";

export const ProjectsPage = () => {
    const {projects, loading, error, fetchProjects, deleteProject} = useProjectsStore();
    const {tasks, fetchTasks, clearTasks} = useTasksStore();
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [viewingProject, setViewingProject] = useState<Project | null>(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("priority");


    const {currentTeamspaceId} = useTeamspacesStore();
    const {comments, fetchComments} = useCommentsStore();

    const filteredProjects = useMemo(() => {
        return filterAndSortItems(projects, projectConfig, {
            searchQuery: searchQuery,
            status: statusFilter,
            priority: priorityFilter,
            sortBy: sortBy,
        });
    }, [projects, searchQuery, statusFilter, priorityFilter, sortBy])

    const filtredTasks = useMemo(() => {
        return filterAndSortItems(tasks, taskConfig, {
            sortBy: 'priority'
        })
    }, [tasks])

    const viewProjectEvent = (project: Project) => {
        if (currentTeamspaceId) {
            void fetchTasks(currentTeamspaceId, project.id)
            void fetchComments(currentTeamspaceId, 'projects', project.id)
            setViewingProject(project)
        }
    }

    const deleteProjectEvent = (project: Project) => {
        if (currentTeamspaceId) {
            void deleteProject(currentTeamspaceId, project.id)
        }
    }

    useEffect(() => {
        if (currentTeamspaceId)
            void fetchProjects(currentTeamspaceId);
    }, [currentTeamspaceId, fetchProjects]);


    return (
        <div className="twg-project-manager">

            <Header
                title="Projects"
                filteredCount={filteredProjects.length}
                totalCount={projects.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={() => setShowCreateModal(true)}
            />

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} statusFilter={statusFilter}
                     setStatusFilter={setStatusFilter} priorityFilter={priorityFilter}
                     setPriorityFilter={setPriorityFilter} sortBy={sortBy} setSortBy={setSortBy}/>

            {loading && <ProjectsEmptyState type="loading"/>}
            {error && <ProjectsEmptyState type="error" message={error}/>}
            {!loading && !error && filteredProjects.length === 0 && (
                <ProjectsEmptyState type="empty"/>
            )}

            {!loading && !error && filteredProjects.length > 0 && (
                <ProjectsView
                    projects={filteredProjects}
                    viewMode={viewMode}
                    onEditProject={(project) => setEditingProject(project)}
                    onViewProject={(project) => viewProjectEvent(project)}
                    onDeleteProject={(project) => deleteProjectEvent(project)}
                />
            )}

            <SlidePanel
                isOpen={showCreateModal || !!editingProject || !!viewingProject}
                onClose={() => {
                    setShowCreateModal(false);
                    setEditingProject(null);
                    setViewingProject(null);
                    clearTasks();
                }}
                title={
                    viewingProject
                        ? viewingProject.name
                        : editingProject
                            ? "Edit Project"
                            : "New Project"
                }
                width="xl"
            >
                {showCreateModal && (
                    <ProjectNewForm
                        onClose={() => setShowCreateModal(false)}
                        onSuccess={() => setShowCreateModal(false)}
                    />
                )}

                {viewingProject && (
                    <ProjectView
                        project={viewingProject}
                        tasks={filtredTasks}
                        comments={comments}
                    />
                )}

                {editingProject && (
                    <ProjectEditForm
                        project={editingProject}
                        onClose={() => {
                            setEditingProject(null);
                            clearTasks();
                        }}
                        onSuccess={() => setEditingProject(null)}
                    />
                )}
            </SlidePanel>
        </div>
    );
};