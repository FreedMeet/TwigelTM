import type {Priority, Status} from "../types/enums.ts";
import {CheckCircle, Circle} from "lucide-react";

export const getPriorityConfig = (priority: Priority) => {
    switch (priority) {
        case 'urgent': return { color: 'bg-red-100 text-red-700',    label: 'Urgent' };
        case 'high':   return { color: 'bg-orange-100 text-orange-700', label: 'High' };
        case 'medium': return { color: 'bg-yellow-100 text-yellow-700', label: 'Medium' };
        case 'low':    return { color: 'bg-green-100 text-green-700', label: 'Low' };
        default:       return { color: 'bg-gray-100 text-gray-700',   label: priority };
    }
};

export const getStatusConfig = (status: Status) => {
    switch (status) {
        case 'done':        return { color: 'bg-green-100 text-green-700',   label: 'Done' };
        case 'in_progress': return { color: 'bg-blue-100 text-blue-700',    label: 'In Progress' };
        case 'not_started': return { color: 'bg-gray-100 text-gray-700',    label: 'Not Started' };
        case 'on_hold':     return { color: 'bg-yellow-100 text-yellow-700', label: 'On Hold' };
        case 'cancelled':   return { color: 'bg-red-100 text-red-700',      label: 'Cancelled' };
        default:            return { color: 'bg-gray-100 text-gray-700',    label: status };
    }
};

export const getStatusIcon = (status: Status) => {
    switch (status) {
        case 'done':
            return <CheckCircle size={16} className="text-green-500"/>;
        case 'in_progress':
            return <Circle size={16} className="text-blue-500"/>;
        case 'not_started':
            return <Circle size={16} className="text-gray-700"/>;
        case 'on_hold':
            return <Circle size={16} className="text-yellow-700"/>;
        case 'cancelled':
            return <Circle size={16} className=" text-red-700"/>;
        default:
            return <Circle size={16} className=" text-gray-700"/>;
    }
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