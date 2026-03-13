import type { ProjectWithDetails as Project } from "@shared/types/models.ts";
import ProjectCard from "./ProjectCard.tsx";
import ProjectCompactCard from "./ProjectCompactCard.tsx";

type ProjectsViewProps =
    {
        projects: Project[];
        viewMode: "grid" | "list";
        onViewProject: (project: Project) => void;
        onDeleteProject: (project: Project) => void;
    };

export default function ProjectsView({
    projects,
    viewMode,
    onViewProject,
    onDeleteProject,
}: ProjectsViewProps) {
    return (
        <div className={`twg-project-list ${viewMode === "grid" ? "twg-project-grid" : ""}`}>
            {projects.map(project => (
                viewMode === "list"
                    ? <ProjectCompactCard
                        key={project.id}
                        project={project}
                        onView={() => onViewProject(project)}
                        onDelete={() => onDeleteProject(project)}
                    />
                    : <ProjectCard
                        key={project.id}
                        project={project}
                        onView={() => onViewProject(project)}
                        onDelete={() => onDeleteProject(project)}
                    />
            ))}
        </div>
    );
}
