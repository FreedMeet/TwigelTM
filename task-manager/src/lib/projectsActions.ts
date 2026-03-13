import type { ProjectWithDetails as Project } from "@shared/types/models";

export const saveProjects = (newProjects: Project[]) => {
    console.log("[SAVE STUB] Projects would be saved:", newProjects.length, "items");
};

export const createProject = (projectData: Partial<Project>, projects: Project[]) => {
    console.log("[SAVE STUB] Project would be created:", projectData, projects);
};


export const updateProject = (projectId: number, projectData: Partial<Project>, projects: Project[]) => {
    const updatedProjects = projects.map((p) =>
        p.id === projectId ? { ...p, ...projectData, updatedAt: new Date() } : p
    );

    saveProjects(updatedProjects);
};
