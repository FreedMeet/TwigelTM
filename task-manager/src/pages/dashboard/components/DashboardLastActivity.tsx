import {ArrowRight} from "lucide-react";
import type {FC, JSX} from "react";
import type {ActivityType, DashboardStats} from "../../../types/dashboard.ts";

type Props = {
    stats: DashboardStats;
    getActivityIcon: (type: ActivityType) => JSX.Element;
    formatTimeAgo: (date: Date) => string;
}

export const DashboardLastActivity: FC<Props> = ({stats, getActivityIcon, formatTimeAgo}) => {
    return (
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
    )
}