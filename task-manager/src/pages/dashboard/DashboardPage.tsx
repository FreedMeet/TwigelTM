import {
    Activity,
    Calendar,
    CheckCircle,
    FileText,
    Folder,
    MessageCircle,
    Plus
} from "lucide-react";
import {useEffect, useMemo, useState} from "react";
import {useProjectsStore} from "../../stores/projectsStore.ts";
import {useDocsStore} from "../../stores/docsStore.ts";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";
import {DashboardHeader} from "./components/DashboardHeader.tsx";
import {DashboardActions} from "./components/DashboardActions.tsx";
import {DashboardStatistics} from "./components/DashboardStatistics.tsx";
import {DashboardLastActivity} from "./components/DashboardLastActivity.tsx";
import {DashboardProgress} from "./components/DashboardProgress.tsx";
import type {ActivityType, DashboardStats, QuickAction} from "../../types/dashboard.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import {ProjectNewForm} from "../projects/components/ProjectNewForm.tsx";
import {DocNewForm} from "../docs/components/DocNewForm.tsx";
import {MeetingNewForm} from "../meetings/components/MeetingNewForm.tsx";

export const DashboardPage = () => {

    const projects = useProjectsStore(state => state.projects);
    const docs = useDocsStore(state => state.docs);
    const fetchProjects = useProjectsStore(state => state.fetchProjects);
    const fetchDocs = useDocsStore(state => state.fetchDocs);

    const {currentTeamspaceId} = useTeamspacesStore()

    useEffect(() => {
        if (currentTeamspaceId) {
            void fetchProjects(currentTeamspaceId);
            void fetchDocs(currentTeamspaceId);
        }
    }, [fetchProjects, fetchDocs, currentTeamspaceId]);

    const stats = useMemo<DashboardStats>(() => {
        return {
            totalProjects: projects.length,
            activeProjects: projects.filter(p => p.status === 'in_progress').length,
            completedProjects: projects.filter(p => p.status === 'done').length,

            totalTasks: projects.reduce(
                (acc, project) => acc + project.tasks.length,
                0
            ),
            completedTasks: projects.reduce(
                (acc, p) =>
                    acc + p.tasks.filter(t => t.status === 'done').length,
                0
            ),
            pendingTasks: projects.reduce(
                (acc, p) =>
                    acc + p.tasks.filter(t => t.status === 'on_hold').length,
                0
            ),

            teamMembers: 0,
            upcomingMeetings: 0,
            totalDocuments: docs.length,
            draftDocuments: docs.filter(d => d.status === 'draft').length,
            publishedDocuments: docs.filter(d => d.status === 'published').length,
            recentActivity: [],
        };
    }, [projects, docs]);

    const quickActions: QuickAction[] = [
        {
            id: '1',
            title: 'Create Project',
            description: 'New project',
            icon: <Plus size={20}/>,
            color: '#3B82F6',
            action: () => setShowCreateProject(true)
        },
        // {
        //     id: '2',
        //     title: 'Add Task',
        //     description: 'New task',
        //     icon: <CheckCircle size={20}/>,
        //     color: '#10B981',
        //     action: () => setShowCreateTask(true)
        // },
        {
            id: '2',
            title: 'Schedule Meeting',
            description: 'New meeting',
            icon: <Calendar size={20}/>,
            color: '#F59E0B',
            action: () => setShowCreateMeeting(true)
        },
        {
            id: '3',
            title: 'Create Document',
            description: 'New document',
            icon: <FileText size={20}/>,
            color: '#8B5CF6',
            action: () => setShowCreateDoc(true)
        }
    ];

    const formatTimeAgo = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (minutes < 60) return `${minutes} minute ago`;
        if (hours < 24) return `${hours} hour ago`;
        return `${days} days ago`;
    };

    const getActivityIcon = (type: ActivityType) => {
        switch (type) {
            case 'project_created':
                return <Folder size={16} className="text-blue-500"/>;
            case 'task_completed':
                return <CheckCircle size={16} className="text-green-500"/>;
            case 'meeting_scheduled':
                return <Calendar size={16} className="text-orange-500"/>;
            case 'document_updated':
                return <FileText size={16} className="text-purple-500"/>;
            case 'comment_added':
                return <MessageCircle size={16} className="text-gray-500"/>;
            default:
                return <Activity size={16} className="text-gray-500"/>;
        }
    };

    const [showCreateProject, setShowCreateProject] = useState(false);
    const [showCreateTask, setShowCreateTask] = useState(false);
    const [showCreateDoc, setShowCreateDoc] = useState(false);
    const [showCreateMeeting, setShowCreateMeeting] = useState(false);


    const closeHandler = () => {
        setShowCreateProject(false);
        setShowCreateTask(false);
        setShowCreateDoc(false);
        setShowCreateMeeting(false);
    }

    return (
        <div className="twg-company-home">
            <DashboardHeader/>

            <DashboardActions quickActions={quickActions}/>

            <DashboardStatistics stats={stats}/>

            <DashboardLastActivity stats={stats} getActivityIcon={getActivityIcon} formatTimeAgo={formatTimeAgo}/>

            <DashboardProgress projects={projects}/>


            <SlidePanel
                isOpen={showCreateProject || showCreateTask || showCreateDoc || showCreateMeeting}
                onClose={closeHandler}
                title={showCreateProject ? "Create Project" : showCreateTask ? "Create Task" : showCreateDoc ? "Create Document" : "Create Meeting"}
                width="xl"
            >
                {showCreateProject && (
                    <ProjectNewForm
                        onClose={closeHandler}
                        onSuccess={closeHandler}
                    />
                )}
                {showCreateDoc && (
                    <DocNewForm
                        onClose={closeHandler}
                        onSuccess={closeHandler}
                    />
                )}
                {showCreateMeeting && (
                    <MeetingNewForm
                        onClose={closeHandler}
                        onSuccess={closeHandler}
                    />
                )}
            </SlidePanel>
        </div>

    )
}