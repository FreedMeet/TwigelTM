import { Prisma, PrismaClient } from "@generated/prisma/client";
import { CreateProjectDto, UpdateProjectDto } from "@shared/schemas/project.schemas";
import { AddProjectMemberDto, UpdateProjectMemberDto } from "@shared/schemas/projectMember.schemas";

const projectInclude = {
    tags: {
        include: { tag: true }
    },
    members: {
        include: { user: true },
        where: { status: 'active' }
    },
    docs: {
        include: { tags: { include: { tag: true } }, author: true }
    },
    _count: {
        select: { comments: true, attachments: true, tasks: true }
    }
} satisfies Prisma.ProjectInclude


export function getProjects(prisma: PrismaClient, teamspaceId: number, userId?: number) {
    return prisma.project.findMany({
        where: {
            teamspaceId,
            ...(userId !== undefined && {
                members: {
                    some: { userId }
                }
            })
        },
        include: projectInclude,
    })
}

export function getProjectById(prisma: PrismaClient, projectId: number) {
    return prisma.project.findUnique({
        where: { id: projectId },
        include: projectInclude,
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
            category: data.category ?? null,
            startDate: data.startDate ? new Date(data.startDate) : null,
            endDate: data.endDate ? new Date(data.endDate) : null,
            members: {
                create: {
                    userId: managerId,
                    status: 'active',
                }
            }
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

export async function addProjectMember(
    prisma: PrismaClient,
    projectId: number,
    data: AddProjectMemberDto
) {
    return prisma.projectMember.create({
        data: { projectId, userId: data.userId, status: data.status },
        include: { user: true },
    })
}

export async function deleteProjectMember(
    prisma: PrismaClient,
    projectId: number,
    userId: number
) {
    return prisma.projectMember.delete({
        where: { projectId_userId: { projectId, userId } },
    })
}

export async function updateProjectMember(
    prisma: PrismaClient,
    projectId: number,
    userId: number,
    data: UpdateProjectMemberDto
) {
    return prisma.projectMember.update({
        where: { projectId_userId: { projectId, userId } },
        data: { status: data.status },
        include: { user: true },
    })
}
