import type {ReactNode} from "react";

export type ActivityType = 'project_created' | 'task_completed' | 'meeting_scheduled' | 'document_updated' | 'comment_added';

export interface DashboardStats {
    totalProjects: number;
    activeProjects: number;
    completedProjects: number;
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    teamMembers: number;
    upcomingMeetings: number;
    totalDocuments: number;
    draftDocuments: number;
    publishedDocuments: number;
    recentActivity: ActivityItem[];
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