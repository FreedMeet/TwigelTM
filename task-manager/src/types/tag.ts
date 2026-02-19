interface Tag {
    id: number;
    name: string;
}

export interface TagOnEntity {
    id: number
    tag: Tag
    tagId: string
    entityId: string
    entityType: string
    docId: string;
    meetingId: string
    projectId: string
    taskId: string
}