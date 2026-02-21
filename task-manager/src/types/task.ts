import type {Priority, Status} from "./enums.ts";
import type {UserProfile} from "./user.ts";
import type {TagOnEntity} from "./tag.ts";

export interface TaskDependency {
    id: number;
    from: { id: number; name: string; status: Status };
    to: { id: number; name: string; status: Status };
}

export interface Task {
    id: number;
    name: string;
    description?: string;
    summary?: string;
    status: Status;
    priority: Priority;
    createdAt: Date;
    updatedAt: Date;
    dueDate?: Date;
    estimatedTime?: number;
    actualTime?: number;
    projectId: number;

    author: UserProfile;
    assignees: UserProfile[];

    parentTask?: { id: number; name: string; status: Status };
    subtasks: Task[];

    dependencies: TaskDependency[];
    dependents: TaskDependency[];

    project?: {
        members: { user: UserProfile }[]
    }

    _count?: {
        comments: number;
        attachments: number;
    };

    tags: TagOnEntity[];
}
