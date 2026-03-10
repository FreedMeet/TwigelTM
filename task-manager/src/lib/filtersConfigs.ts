import type { Priority, UserRole } from "@shared/types/enums.ts";
import type { FilterSortConfig } from "../utils/filterAndSort.ts";
import type {
    DocWithDetails as Doc,
    MeetingWithParticipants as Meeting, MemberWithUser,
    ProjectWithDetails as Project, TagOnEntityWithTag,
    TaskWithDependencies as Task
} from "@shared/types/models.ts";

export const taskConfig: FilterSortConfig<Task> = {
    searchFields: (task) => [
        task.name,
        task.description || "",
        ...(task.tags?.map((t: TagOnEntityWithTag) => t.tag.name) || []),
    ],

    filter: (task, filters) => {
        if (filters.status && filters.status !== "all" && task.status !== filters.status) return false;
        return !(filters.priority && filters.priority !== "all" && task.priority !== filters.priority);

    },

    getSortComparator: (sortBy) => {
        switch (sortBy) {
            case "dueDate":
                return (a, b) => {
                    const da = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
                    const db = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
                    return da - db;
                };

            case "priority":
                return (a, b) => {
                    const order: Record<Priority | "none", number> = { urgent: 4, high: 3, medium: 2, low: 1, none: 0 };
                    return order[b.priority ?? "none"] - order[a.priority ?? "none"];
                };

            case "createdAt":
                return (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

            case "updatedAt":
                return (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();

            case "name":
                return (a, b) => a.name.localeCompare(b.name);

            default:
                return null;
        }
    },
};

export const projectConfig: FilterSortConfig<Project> = {
    searchFields: (project) => [
        project.name,
        project.description || "",
        ...(project.tags?.map((t: TagOnEntityWithTag) => t.tag.name) || []),
    ],

    filter: (project, filters) => {
        if (filters.status && filters.status !== "all" && project.status !== filters.status) return false;
        if (filters.priority && filters.priority !== "all" && project.priority !== filters.priority) return false;
        return !(filters.category && project.category !== filters.category);

    },

    getSortComparator: (sortBy) => {
        switch (sortBy) {
            case "dueDate":
                return (a, b) => {
                    const da = a.endDate ? new Date(a.endDate).getTime() : Infinity;
                    const db = b.endDate ? new Date(b.endDate).getTime() : Infinity;
                    return da - db;
                };

            case "priority":
                return (a, b) => {
                    const order: Record<Priority | "none", number> = { urgent: 4, high: 3, medium: 2, low: 1, none: 0 };
                    return order[b.priority ?? "none"] - order[a.priority ?? "none"];
                };

            case "createdAt":
                return (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

            case "updatedAt":
                return (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();

            case "name":
                return (a, b) => a.name.localeCompare(b.name);

            default:
                return null;
        }
    },
};

export const docConfig: FilterSortConfig<Doc> = {
    searchFields: (doc) => [
        doc.title,
        doc.content || "",
        ...(doc.tags?.map((t: TagOnEntityWithTag) => t.tag.name) || []),
    ],

    filter: (doc, filters) => {
        if (filters.docStatus && filters.docStatus !== "all" && doc.status !== filters.docStatus) return false;
        if (filters.type && doc.type !== filters.type) return false;
        return !(filters.category && doc.category !== filters.category);

    },

    getSortComparator: (sortBy) => {
        switch (sortBy) {
            case "name":
                return (a, b) => a.title.localeCompare(b.title);

            case "createdAt":
                return (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

            case "updatedAt":
                return (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();

            case "wordCount":
                return (a, b) => b.wordCount - a.wordCount;

            default:
                return null;
        }
    },
};

export const meetingConfig: FilterSortConfig<Meeting> = {
    searchFields: (meeting) => [
        meeting.title,
        meeting.description || "",
    ],

    filter: (meeting, filters) => {
        if (filters.meetingStatus && filters.meetingStatus !== "all" && meeting.status !== filters.meetingStatus) return false;
        if (filters.type && meeting.type !== filters.type) return false;
        return !(filters.category && meeting.category !== filters.category);
    },

    getSortComparator: (sortBy) => {
        switch (sortBy) {
            case "name":
                return (a, b) => a.title.localeCompare(b.title);

            case "createdAt":
                return (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

            case "updatedAt":
                return (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();

            default:
                return null;
        }
    },
};

const roleOrder: Record<UserRole, number> = {
    admin: 0,
    editor: 1,
    viewer: 2,
};

export const memberConfig: FilterSortConfig<MemberWithUser> = {
    searchFields: (member) => [
        member.role
    ],

    filter: (member, filters) => {
        if (filters.role && member.role !== filters.role) return false;
        return !(filters.teamspaceId && member.teamspaceId !== filters.teamspaceId);
    },

    getSortComparator: (sortBy) => {
        switch (sortBy) {
            case "role":
                return (a, b) => (roleOrder[a.role] ?? 99) - (roleOrder[b.role] ?? 99);
            default:
                return null;
        }
    }
}
