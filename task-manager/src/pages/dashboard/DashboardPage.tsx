import {
    Activity,
    ArrowRight,
    Calendar,
    CheckCircle,
    FileText,
    Folder,
    Home,
    MessageCircle,
    Plus,
    Users
} from "lucide-react";
import {useEffect, useMemo} from "react";
import {useProjectsStore} from "../../stores/projectsStore.ts";
import {useDocsStore} from "../../stores/docsStore.ts";
import {formatDate} from "../../utils/formatDate.ts";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";

interface DashboardStats {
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

interface ActivityItem {
    id: string;
    type: 'project_created' | 'task_completed' | 'meeting_scheduled' | 'document_updated' | 'comment_added';
    title: string;
    description: string;
    user: { id: string; name: string; avatar?: string };
    timestamp: Date;
    relatedItem?: { id: string; name: string; type: string };
}

interface QuickAction {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    action: () => void;
}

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
            action: () => console.log('Create project')
        },
        {
            id: '2',
            title: 'Add Task',
            description: 'New task',
            icon: <CheckCircle size={20}/>,
            color: '#10B981',
            action: () => console.log('Create task')
        },
        {
            id: '3',
            title: 'Schedule Meeting',
            description: 'New meeting',
            icon: <Calendar size={20}/>,
            color: '#F59E0B',
            action: () => console.log('Schedule meeting')
        },
        {
            id: '4',
            title: 'Create Document',
            description: 'New document',
            icon: <FileText size={20}/>,
            color: '#8B5CF6',
            action: () => console.log('Create document')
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

    const getActivityIcon = (type: ActivityItem['type']) => {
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

    return (
        <div className="twg-company-home">
            <div className="twg-company-header">
                <div className="twg-company-header-left">
                    <h1 className="twg-company-title">
                        <Home size={24}/>
                        Company Home
                    </h1>
                    <p className="twg-company-subtitle">
                        Welcome to the central control panel
                    </p>
                </div>
            </div>

            {/* Quick actions */}
            <div className="twg-quick-actions">
                <h2 className="twg-section-title">Quick actions</h2>
                <div className="twg-quick-actions-grid">
                    {quickActions.map(action => (
                        <div
                            key={action.id}
                            className="twg-quick-action-card"
                            onClick={action.action}
                        >
                            <div
                                className="twg-quick-action-icon"
                                style={{backgroundColor: action.color}}
                            >
                                {action.icon}
                            </div>
                            <div className="twg-quick-action-content">
                                <h3 className="twg-quick-action-title">{action.title}</h3>
                                <p className="twg-quick-action-description">{action.description}</p>
                            </div>
                            <ArrowRight size={16} className="twg-quick-action-arrow"/>
                        </div>
                    ))}
                </div>
            </div>

            {/* Statistics */}
            <div className="twg-stats-section">
                <h2 className="twg-section-title">Overview</h2>
                <div className="twg-stats-grid">
                    {/* Projects */}
                    <div className="twg-stat-card">
                        <div className="twg-stat-header">
                            <div className="twg-stat-icon twg-stat-icon-blue">
                                <Folder size={20}/>
                            </div>
                            <div className="twg-stat-info">
                                <h3 className="twg-stat-title">Projects</h3>
                                <p className="twg-stat-value">{stats.totalProjects}</p>
                            </div>
                        </div>
                        <div className="twg-stat-details">
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">Active</span>
                                <span className="twg-stat-number">{stats.activeProjects}</span>
                            </div>
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">Completed</span>
                                <span className="twg-stat-number">{stats.completedProjects}</span>
                            </div>
                        </div>
                    </div>

                    {/* Tasks */}
                    <div className="twg-stat-card">
                        <div className="twg-stat-header">
                            <div className="twg-stat-icon twg-stat-icon-green">
                                <CheckCircle size={20}/>
                            </div>
                            <div className="twg-stat-info">
                                <h3 className="twg-stat-title">Tasks</h3>
                                <p className="twg-stat-value">{stats.totalTasks}</p>
                            </div>
                        </div>
                        <div className="twg-stat-details">
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">Completed</span>
                                <span className="twg-stat-number">{stats.completedTasks}</span>
                            </div>
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">On Hold</span>
                                <span className="twg-stat-number">{stats.pendingTasks}</span>
                            </div>
                        </div>
                    </div>

                    {/* Team */}
                    <div className="twg-stat-card">
                        <div className="twg-stat-header">
                            <div className="twg-stat-icon twg-stat-icon-purple">
                                <Users size={20}/>
                            </div>
                            <div className="twg-stat-info">
                                <h3 className="twg-stat-title">Team</h3>
                                <p className="twg-stat-value">{stats.teamMembers}</p>
                            </div>
                        </div>
                        <div className="twg-stat-details">
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">Members</span>
                                <span className="twg-stat-number">{stats.teamMembers}</span>
                            </div>
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">Meetings</span>
                                <span className="twg-stat-number">{stats.upcomingMeetings}</span>
                            </div>
                        </div>
                    </div>

                    {/* Documents */}
                    <div className="twg-stat-card">
                        <div className="twg-stat-header">
                            <div className="twg-stat-icon twg-stat-icon-orange">
                                <FileText size={20}/>
                            </div>
                            <div className="twg-stat-info">
                                <h3 className="twg-stat-title">Documents</h3>
                                <p className="twg-stat-value">{stats.totalDocuments}</p>
                            </div>
                        </div>
                        <div className="twg-stat-details">
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">Draft</span>
                                <span className="twg-stat-number">{stats.draftDocuments}</span>
                            </div>
                            <div className="twg-stat-item">
                                <span className="twg-stat-label">Published</span>
                                <span className="twg-stat-number">{stats.publishedDocuments}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Последняя активность */}
            <div className="twg-activity-section">
                <div className="twg-activity-header">
                    <h2 className="twg-section-title">Last Activity</h2>
                    <button className="twg-btn twg-btn-ghost twg-btn-sm">
                        View all
                        <ArrowRight size={14}/>
                    </button>
                </div>

                <div className="twg-activity-list">
                    {stats.recentActivity.map(activity => (
                        <div key={activity.id} className="twg-activity-item">
                            <div className="twg-activity-icon">
                                {getActivityIcon(activity.type)}
                            </div>
                            <div className="twg-activity-content">
                                <div className="twg-activity-header">
                                    <h4 className="twg-activity-title">{activity.title}</h4>
                                    <span className="twg-activity-time">
                    {formatTimeAgo(activity.timestamp)}
                  </span>
                                </div>
                                <p className="twg-activity-description">{activity.description}</p>
                                <div className="twg-activity-meta">
                                    <span className="twg-activity-user">{activity.user.name}</span>
                                    {activity.relatedItem && (
                                        <span className="twg-activity-related">
                      • {activity.relatedItem.name}
                    </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Progress */}
            <div className="twg-progress-section">
                <h2 className="twg-section-title">Progress</h2>
                <div className="twg-progress-grid">
                    {projects.map(project => (
                        <div key={project.id} className="twg-progress-card">
                            <div className="twg-progress-header">
                                <h3 className="twg-progress-title">{project.name}</h3>
                                <span className="twg-progress-percentage">{project.progress}%</span>
                            </div>
                            <div className="twg-progress-bar">
                                <div
                                    className={`twg-progress-fill ${project.progress === 100 ? 'twg-progress-fill-completed' : ''}`}
                                    style={{width: `${project.progress}%`}}/>
                            </div>
                            <div className="twg-progress-meta">
                                <span
                                    className={`twg-progress-status ${project.status === 'done' ? 'twg-progress-status-completed' : ''}`}>
                                    {project.status}
                                </span>
                                <span className="twg-progress-deadline">{formatDate(project.endDate)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

    )
}