import {CheckCircle, FileText, Folder, Users} from "lucide-react";
import type {DashboardStats} from "../../../types/dashboard.ts";
import type {FC} from "react";

type Props = {
    stats: DashboardStats
}

export const DashboardStatistics: FC<Props> = ({stats}) => {
    return (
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
    )
}