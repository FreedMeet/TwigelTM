import { Prisma, PrismaClient } from "@generated/prisma/client";
import { CreateProjectDto, UpdateProjectDto } from "@shared/schemas/project.schemas";

const projectInclude = {
    tags: {
        include: { tag: true }
    },
    members: {
        include: { user: true },
        where: { status: 'active' }
    },
    _count: {
        select: { comments: true, attachments: true, tasks: true }
    }
} satisfies Prisma.ProjectInclude

export function getProjects(prisma: PrismaClient, teamspaceId: number) {

    return prisma.project.findMany({
        where: { teamspaceId },
        include: projectInclude,
    })
}

export function getProjectById(prisma: PrismaClient, projectId: number) {
    return prisma.project.findUnique({
        where: {
            id: projectId
        }
    })
}

export async function createProject(prisma: PrismaClient, data: CreateProjectDto, managerId: number, teamspaceId: number) {
    return prisma.project.create({
        data: {
            name: data.name,
            teamspaceId,
            managerId,
            description: data.description ?? null,
            status: data.status,
            priority: data.priority,
            budget: data.budget ?? null,
            category: data.category ?? null,
            startDate: data.startDate ? new Date(data.startDate) : null,
            endDate: data.endDate ? new Date(data.endDate) : null,
        },
        include: projectInclude,
    })
}

export async function updateProject(prisma: PrismaClient, id: number, data: UpdateProjectDto) {
    return prisma.project.update({
        where: { id },
        data: {
            ...(data.name !== undefined && { name: data.name }),
            ...(data.description !== undefined && { description: data.description }),
            ...(data.status !== undefined && { status: data.status }),
            ...(data.priority !== undefined && { priority: data.priority }),
            ...(data.budget !== undefined && { budget: data.budget }),
            ...(data.progress !== undefined && { progress: data.progress }),
            ...(data.category !== undefined && { category: data.category }),
            ...(data.startDate !== undefined && { startDate: new Date(data.startDate) }),
            ...(data.endDate !== undefined && { endDate: new Date(data.endDate) }),
        },
        include: projectInclude,
    })
}

export async function deleteProject(prisma: PrismaClient, id: number) {
    return prisma.project.delete({
        where: { id },
    })
}
