import { CheckCircle, FileText, Folder, Users } from "lucide-react";
import type { DashboardStats } from "../../../types/dashboard.ts";
import { useProjectsStore } from "src/stores/projectsStore.ts";
import { useTasksStore } from "src/stores/tasksStore.ts";
import { useMembersStore } from "src/stores/membersStore.ts";
import { useMeetingsStore } from "src/stores/meetingsStore.ts";
import { useDocsStore } from "src/stores/docsStore.ts";
import { useEffect, useMemo } from "react";


export const DashboardStatistics = () => {

    const { projects } = useProjectsStore()
    const { tasks } = useTasksStore()
    const { members } = useMembersStore()
    const { meetings } = useMeetingsStore()
    const { docs } = useDocsStore()

    const now = new Date()
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    const stats = useMemo<DashboardStats>(() => {
        return {
            // Projects
            totalProjects: projects.length,
            activeProjects: projects.filter(p => p.status === 'in_progress').length,
            overdueProjects: projects.filter(p =>
                p.endDate && new Date(p.endDate) < now && p.status !== 'done'
            ).length,

            // Tasks
            inProgressTasks: tasks.filter(t => t.status === 'in_progress').length,
            overdueTasks: tasks.filter(t =>
                t.dueDate && new Date(t.dueDate) < now && t.status !== 'done'
            ).length,

            // Team
            teamMembers: members.length,
            upcomingMeetings: meetings.filter(m =>
                new Date(m.startTime) > now && m.status === 'scheduled'
            ).length,

            // Documents
            totalDocuments: docs.length,
            draftDocuments: docs.filter(d => d.status === 'draft').length,
            recentlyUpdatedDocuments: docs.filter(d =>
                new Date(d.updatedAt) > sevenDaysAgo
            ).length,
        }
    }, [projects, tasks, members, meetings, docs])

    useEffect(() => { console.log(stats) }, [stats])

    return (
        <div className="twg-stats-section">
            <h2 className="twg-section-title">Overview</h2>
            <div className="twg-stats-grid">

                {/* Projects */}
                <div className="twg-stat-card">
                    <div className="twg-stat-header">
                        <div className="twg-stat-icon twg-stat-icon-blue">
                            <Folder size={20} />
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
                            <span className="twg-stat-label twg-stat-label-warn">Overdue</span>
                            <span className="twg-stat-number twg-stat-number-warn">{stats.overdueProjects}</span>
                        </div>
                    </div>
                </div>

                {/* Tasks */}
                <div className="twg-stat-card">
                    <div className="twg-stat-header">
                        <div className="twg-stat-icon twg-stat-icon-green">
                            <CheckCircle size={20} />
                        </div>
                        <div className="twg-stat-info">
                            <h3 className="twg-stat-title">Tasks</h3>
                            <p className="twg-stat-value">{stats.inProgressTasks}</p>
                        </div>
                    </div>
                    <div className="twg-stat-details">
                        <div className="twg-stat-item">
                            <span className="twg-stat-label">In Progress</span>
                            <span className="twg-stat-number">{stats.inProgressTasks}</span>
                        </div>
                        <div className="twg-stat-item">
                            <span className="twg-stat-label twg-stat-label-warn">Overdue</span>
                            <span className="twg-stat-number twg-stat-number-warn">{stats.overdueTasks}</span>
                        </div>
                    </div>
                </div>

                {/* Team */}
                <div className="twg-stat-card">
                    <div className="twg-stat-header">
                        <div className="twg-stat-icon twg-stat-icon-purple">
                            <Users size={20} />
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
                            <span className="twg-stat-label">Upcoming</span>
                            <span className="twg-stat-number">{stats.upcomingMeetings}</span>
                        </div>
                    </div>
                </div>

                {/* Documents */}
                <div className="twg-stat-card">
                    <div className="twg-stat-header">
                        <div className="twg-stat-icon twg-stat-icon-orange">
                            <FileText size={20} />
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
                            <span className="twg-stat-label">Recent</span>
                            <span className="twg-stat-number">{stats.recentlyUpdatedDocuments}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
