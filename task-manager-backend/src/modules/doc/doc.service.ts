import {Prisma, PrismaClient} from "../../../generated/prisma/client";
import {CreateDocDto, UpdateDocDto} from "./doc.routes";

const docInclude = {
    tags: {include: {tag: true}},
    author: true
} satisfies Prisma.DocInclude

export function getDocs(prisma: PrismaClient, teamspaceId: number) {
    return prisma.doc.findMany({
        where: {teamspaceId},
        include: docInclude,
    })
}

export function getDocById(prisma: PrismaClient, id: number) {
    return prisma.doc.findUnique({
        where: {id},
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
            wordCount: data.wordCount ?? 0,
            readTime: data.readTime ?? 0,

            teamspaceId,
            authorId,
        },
        include: docInclude
    })
}


export async function updateDoc(prisma: PrismaClient, id: number, data: UpdateDocDto) {
    return prisma.doc.update({
        where: {id},
        data: {
            ...(data.title !== undefined && {title: data.title}),
            ...(data.content !== undefined && {content: data.content}),
            ...(data.type !== undefined && {type: data.type}),
            ...(data.status !== undefined && {status: data.status}),
            ...(data.category !== undefined && {category: data.category}),
            ...(data.wordCount !== undefined && {wordCount: data.wordCount}),
            ...(data.readTime !== undefined && {readTime: data.readTime}),
        },
        include: docInclude
    })
}


export async function deleteDoc(prisma: PrismaClient, id: number) {
    return prisma.doc.delete({
        where: {id},
    })
}