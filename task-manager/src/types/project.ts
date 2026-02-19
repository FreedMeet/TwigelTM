import type {UserProfile} from "./user.ts";
import type {Attachment} from "./attachment.ts";
import type {Priority, Status} from "./enums.ts";
import type {Task} from "./task.ts";
import type {TagOnEntity} from "./tag.ts";
import type {ProjectMembers} from "./projectMembers.ts";
import type {Comment} from "./comment.ts";

export interface Project {
    id: number;
    name: string;
    description: string;
    teamspaceId: string;
    status: Status;
    priority: Priority;
    startDate?: Date;
    endDate?: Date;
    manager: UserProfile;
    members: ProjectMembers[];
    budget?: number;
    progress: number;
    tags: TagOnEntity[];
    category: string;
    createdAt: Date;
    updatedAt: Date;
    isFavorite: boolean;
    attachments: Attachment[];
    comments: Comment[];
    tasks: Task[];
}