import { Prisma, PrismaClient } from "../../../generated/prisma/client";
import { CreateDocDto, UpdateDocDto } from "@shared/schemas/doc.schemas";

const docInclude = {
    tags: { include: { tag: true } },
    author: { select: { id: true, username: true, email: true, avatar: true } }
} satisfies Prisma.DocInclude

export function getDocs(prisma: PrismaClient, teamspaceId: number) {
    return prisma.doc.findMany({
        where: { teamspaceId },
        include: docInclude,
    })
}

export function getDocById(prisma: PrismaClient, id: number) {
    return prisma.doc.findUnique({
        where: { id },
        include: docInclude
    })
}

export async function createDoc(prisma: PrismaClient, data: CreateDocDto, authorId: number, teamspaceId: number) {
    return prisma.doc.create({
        data: {
            title: data.title,
            content: data.content,
            type: data.type,
            status: data.status,
            category: data.category ?? null,
            teamspaceId,
            authorId,
        },
        include: docInclude
    })
}

export async function updateDoc(prisma: PrismaClient, id: number, data: UpdateDocDto) {
    return prisma.doc.update({
        where: { id },
        data: {
            ...(data.title !== undefined && { title: data.title }),
            ...(data.content !== undefined && { content: data.content }),
            ...(data.type !== undefined && { type: data.type }),
            ...(data.status !== undefined && { status: data.status }),
            ...(data.category !== undefined && { category: data.category }),
            ...(data.projectId !== undefined && { projectId: data.projectId }),
            ...(data.taskId !== undefined && { taskId: data.taskId }),
        },
        include: docInclude
    })
}

export async function deleteDoc(prisma: PrismaClient, id: number) {
    return prisma.doc.delete({
        where: { id },
    })
}
