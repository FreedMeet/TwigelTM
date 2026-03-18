import type { ReactNode } from "react";

export type ActivityType = 'project_created' | 'task_completed' | 'meeting_scheduled' | 'document_updated' | 'comment_added';

export interface DashboardStats {
    // Projects
    totalProjects: number
    activeProjects: number
    overdueProjects: number

    // Tasks
    inProgressTasks: number
    overdueTasks: number

    // Team
    teamMembers: number
    upcomingMeetings: number

    // Documents
    totalDocuments: number
    draftDocuments: number
    recentlyUpdatedDocuments: number
}

export interface ActivityItem {
    id: string;
    type: ActivityType;
    title: string;
    description: string;
    user: { id: string; name: string; avatar?: string };
    timestamp: Date;
    relatedItem?: { id: string; name: string; type: string };
}

export interface QuickAction {
    id: string;
    title: string;
    description: string;
    icon: ReactNode;
    color: string;
    action: () => void;
}
