import type {Priority, Status} from "../types/enums.ts";
import {CheckCircle, Circle} from "lucide-react";

export const getPriorityColor = (priority: Priority) => {
    switch (priority) {
        case 'urgent':
            return 'bg-red-100 text-red-700';
        case 'high':
            return 'bg-orange-100 text-orange-700';
        case 'medium':
            return 'bg-yellow-100 text-yellow-700';
        case 'low':
            return 'bg-green-100 text-green-700';
        default:
            return 'bg-gray-100 text-gray-700';
    }
};

export const getStatusColor = (status: Status) => {
    switch (status) {
        case 'done':
            return 'bg-green-100 text-green-700';
        case 'in_progress':
            return 'bg-blue-100 text-blue-700';
        case 'not_started':
            return 'bg-gray-100 text-gray-700';
        case 'on_hold':
            return 'bg-yellow-100 text-yellow-700';
        case 'cancelled':
            return 'bg-red-100 text-red-700';
        default:
            return 'bg-gray-100 text-gray-700';
    }
};

export const getStatusIcon = (status: Status) => {
    switch (status) {
        case 'done':
            return <CheckCircle size={16} className="text-green-500"/>;
        case 'in_progress':
            return <Circle size={16} className="text-blue-500"/>;
        default:
            return <Circle size={16} className="text-gray-400"/>;
    }
};