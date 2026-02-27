import {ArrowRight} from "lucide-react";
import type {QuickAction} from "../../../types/dashboard.ts";
import type {FC} from "react";

type Props = {
    quickActions: QuickAction[]
}

export const DashboardActions: FC<Props> = ({quickActions}) => {
    return (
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
    )
};