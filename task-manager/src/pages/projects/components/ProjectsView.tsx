import ProjectCard from "./ProjectCard.tsx";
import ProjectCompactCard from "./ProjectCompactCard.tsx";
import type {ProjectCompactDto} from "@shared/schemas/response.schemas.ts";

type ProjectsViewProps =
    {
        projects: ProjectCompactDto[];
        viewMode: "grid" | "list";
        onViewProject: (project: ProjectCompactDto) => void;
        onDeleteProject: (project: ProjectCompactDto) => void;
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
