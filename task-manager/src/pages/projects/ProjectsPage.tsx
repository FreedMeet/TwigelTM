import { useCallback, useEffect, useMemo, useState } from "react";
import { useProjectsStore } from "../../stores/projectsStore";
import ProjectsEmptyState from "./components/ProjectsEmptyState";
import ProjectsView from "./components/ProjectsView";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import { Filters } from "../../components/Filters.tsx";
import { filterAndSortItems } from "../../utils/filterAndSort.ts";
import { projectConfig } from "../../lib/filtersConfigs.ts";
import { Header } from "../../components/Header.tsx";
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { ProjectNewForm } from "./components/ProjectNewForm.tsx";
import ProjectView from "./components/ProjectViewForm.tsx";
import { useUiStore } from "../../stores/uiStore.ts";
import type { Priority, Status } from "@shared/types/enums.ts";
import type { ProjectWithDetails as Project } from "@shared/types/models.ts";
import type { SortByEnum } from "src/types/enums.ts";
import { useTasksStore } from "src/stores/tasksStore.ts";
import { useAsideStore } from "src/stores/asideStore.ts";

export const ProjectsPage = () => {
    const { projects, loading, error, fetchProjects, deleteProject } = useProjectsStore();
    const { fetchTasks } = useTasksStore();
    const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId());
    const { viewMode, setViewMode } = useUiStore();
    const { pushAside, closeAside, replaceRoot, isDeep } = useAsideStore();

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
    const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("priority");

    const filteredProjects = useMemo(() => {
        return filterAndSortItems(projects, projectConfig, {
            searchQuery,
            status: statusFilter,
            priority: priorityFilter,
            sortBy,
        });
    }, [projects, searchQuery, statusFilter, priorityFilter, sortBy]);

    const asideProject = useMemo(
        () => filteredProjects[0] ?? null,
        [filteredProjects]
    );

    const viewProjectEvent = useCallback((project: Project) => {
        if (viewMode === "list") {
            replaceRoot(project.name, <ProjectView project={project} />);
        } else {
            pushAside(project.name, <ProjectView project={project} />);
        }
    }, [viewMode, replaceRoot, pushAside]);

    const openNewProjectForm = useCallback(() => {
        if (viewMode === "list") {
            replaceRoot("New Project", <ProjectNewForm onSuccess={viewProjectEvent} />);
        } else {
            pushAside("New Project", <ProjectNewForm onSuccess={viewProjectEvent} />);
        }
    }, [viewMode, replaceRoot, pushAside, viewProjectEvent]);

    useEffect(() => {
        if (viewMode !== "list") {
            return;
        }
        if (isDeep) return;

        if (asideProject) {
            replaceRoot(asideProject.name, <ProjectView project={asideProject} />);
        } else {
            replaceRoot("New Project", <ProjectNewForm onSuccess={viewProjectEvent} />);
        }
    }, [viewMode, isDeep, asideProject, currentTeamspaceId, replaceRoot, viewProjectEvent]);

    useEffect(() => {
        return () => {
            if (viewMode === "list") closeAside();
        };
    }, [closeAside, viewMode]);

    useEffect(() => {
        void fetchProjects(currentTeamspaceId, true);
    }, [currentTeamspaceId, fetchProjects]);

    const projectIds = useMemo(() => projects.map(p => p.id).join(","), [projects]);

    useEffect(() => {
        if (!projectIds) return;
        projects.forEach(project => {
            void fetchTasks(currentTeamspaceId, project.id);
        });
    }, [projectIds, currentTeamspaceId, fetchTasks]);

    const deleteProjectEvent = useCallback((project: Project) => {
        void deleteProject(currentTeamspaceId, project.id);
    }, [deleteProject, currentTeamspaceId]);

    return (
        <div className="twg-project-manager">
            <Header
                title="Projects"
                filteredCount={filteredProjects.length}
                totalCount={projects.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={openNewProjectForm}
            />

            <Filters
                searchQuery={searchQuery} setSearchQuery={setSearchQuery}
                statusFilter={statusFilter} setStatusFilter={setStatusFilter}
                priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter}
                sortBy={sortBy} setSortBy={setSortBy}
            />

            {loading && <ProjectsEmptyState type="loading" />}
            {error && <ProjectsEmptyState type="error" message={error} />}
            {!loading && !error && filteredProjects.length === 0 && (
                <ProjectsEmptyState type="empty" />
            )}

            {!loading && !error && filteredProjects.length > 0 && (
                <ProjectsView
                    projects={filteredProjects}
                    viewMode={viewMode}
                    onViewProject={viewProjectEvent}
                    onDeleteProject={deleteProjectEvent}
                />
            )}

            {viewMode === "grid" && <SlidePanel />}
        </div>
    );
};
