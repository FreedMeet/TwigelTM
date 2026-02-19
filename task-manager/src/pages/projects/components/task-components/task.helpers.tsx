import type {Priority, Status} from "../../../../types/enums.ts";
import {CheckCircle, Circle} from "lucide-react";


const getStatusIcon = (status: Status) => {
    switch (status) {
        case 'done':
            return <CheckCircle size={16} className="text-green-500" />;
        case 'in_progress':
            return <Circle size={16} className="text-blue-500" />;
        default:
            return <Circle size={16} className="text-gray-400" />;
    }
};
export default getStatusIcon

export const PRIORITY_CONFIG: Record<Priority, { bg: string; color: string }> = {
    low:    { bg: 'var(--twg-gray-bg)',    color: 'var(--twg-gray)'   },
    medium: { bg: 'var(--twg-blue-bg)',    color: 'var(--twg-blue)'   },
    high:   { bg: 'var(--twg-orange-bg)', color: 'var(--twg-orange)' },
    urgent: { bg: 'rgba(239,68,68,0.1)',   color: '#ef4444'           },
};

export const getPriorityColor = (priority: Priority): string => {
    const map: Record<Priority, string> = {
        low: 'priority-low',
        medium: 'priority-medium',
        high: 'priority-high',
        urgent: 'priority-urgent',
    };
    return map[priority];
};

export const isOverdue = (dueDate?: Date): boolean => {
    if (!dueDate) return false;
    const due = new Date(dueDate);
    const now = new Date();
    return due < now && due.toDateString() !== now.toDateString();
};

export const formatMinutes = (minutes: number): string => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}ч ${m > 0 ? m + 'м' : ''}` : `${m}м`;
};