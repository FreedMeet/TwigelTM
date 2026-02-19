import {useEffect, useState} from "react";
import {useProjectsStore} from "../../stores/projectsStore";
import type {Project} from "../../types/project";
import ProjectsEmptyState from "./components/ProjectsEmptyState";
import ProjectsView from "./components/ProjectsView";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import ProjectForm from "./components/ProjectForm.tsx";
import {createProject, updateProject} from "../../lib/projectsActions.ts";
import {useTasksStore} from "../../stores/tasksStore.ts";
import {Filters} from "../../components/Filters.tsx";
import type {Priority, SortByEnum, Status} from "../../types/enums.ts";
import {filterAndSortItems} from "../../utils/filterAndSort.ts";
import {projectConfig, taskConfig} from "../../lib/filtersConfigs.ts";
import {Header} from "../../components/Header.tsx";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";

export const ProjectsPage = () => {
    const {projects, loading, error, fetchProjects} = useProjectsStore();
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

    const filteredProjects = filterAndSortItems(projects, projectConfig, {
        searchQuery: searchQuery,
        status: statusFilter,
        priority: priorityFilter,
        sortBy: sortBy,
    });

    const urgentTasks = filterAndSortItems(tasks, taskConfig, {
        priority: "urgent",
        status: "in_progress"
    })

    const viewProjectEvent = (project: Project) => {
        if (currentTeamspaceId) {
            void fetchTasks(currentTeamspaceId, project.id)
            setViewingProject(project)
        }
    }

    useEffect(() => {
        if (currentTeamspaceId)
            void fetchProjects(currentTeamspaceId);
    }, [currentTeamspaceId, fetchProjects]);


    return (
        <div className="twg-project-manager">

            <Header title="Projects" filteredCount={filteredProjects.length} totalCount={projects.length}
                    viewMode={viewMode} onViewModeChange={setViewMode}/>

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} statusFilter={statusFilter}
                     setStatusFilter={setStatusFilter} priorityFilter={priorityFilter}
                     setPriorityFilter={setPriorityFilter} sortBy={sortBy} setSortBy={setSortBy}/>

            {loading && <ProjectsEmptyState type="loading"/>}
            {error && <ProjectsEmptyState type="error" message={error}/>}
            {!loading && !error && filteredProjects.length === 0 && (
                <ProjectsEmptyState type="empty"/>
            )}

            {!loading && !error && filteredProjects.length > 0 && (
                <ProjectsView projects={filteredProjects} viewMode={viewMode} onEditProject={(project) => {
                    setEditingProject(project);
                }} onViewProject={(project) => viewProjectEvent(project)}/>
            )}

            <SlidePanel
                isOpen={showCreateModal || !!editingProject || !!viewingProject}
                onClose={() => {
                    setShowCreateModal(false);
                    setEditingProject(null);
                    setViewingProject(null);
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
                {viewingProject ? (
                    <ProjectForm
                        project={viewingProject}
                        tasks={urgentTasks}
                        isEdit={false}
                        onSave={() => {
                        }}
                        onClose={() => {
                            setViewingProject(null)
                            clearTasks()
                        }}
                    />
                ) : (
                    <ProjectForm
                        project={editingProject}
                        isEdit={!!editingProject || showCreateModal}
                        onSave={(projectId, projectData) => {
                            if (editingProject) {
                                updateProject(projectId, projectData, projects);
                            } else {
                                createProject(projectData, projects);
                            }
                            setEditingProject(null);
                            setShowCreateModal(false);
                        }}
                        onClose={() => {
                            setShowCreateModal(false);
                            setEditingProject(null);
                            clearTasks()
                        }}
                    />
                )}
            </SlidePanel>
        </div>
    );
};