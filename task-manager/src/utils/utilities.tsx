import type {
    DocStatus,
    DocType,
    RecurringPattern,
    MeetingStatus,
    MeetingType,
    Priority,
    Status,
    UserRole
} from "@shared/types/enums.ts";
import {
    Archive, Calendar, CheckCircle, Circle, Code2, FileSpreadsheet,
    FileText, MapPin, Music, Phone, Users, Video, Image, File, Crown, Edit2, Eye
} from "lucide-react";

export const getPriorityConfig = (priority: Priority) => {
    switch (priority) {
        case 'urgent':
            return { color: 'bg-red-100 text-red-700', label: 'Urgent' };
        case 'high':
            return { color: 'bg-orange-100 text-orange-700', label: 'High' };
        case 'medium':
            return { color: 'bg-yellow-100 text-yellow-700', label: 'Medium' };
        case 'low':
            return { color: 'bg-green-100 text-green-700', label: 'Low' };
        default:
            return { color: 'bg-gray-100 text-gray-700', label: priority };
    }
};

export const getStatusConfig = (status: Status) => {
    switch (status) {
        case 'done':
            return { color: 'bg-green-100 text-green-700', label: 'Done' };
        case 'in_progress':
            return { color: 'bg-blue-100 text-blue-700', label: 'In Progress' };
        case 'not_started':
            return { color: 'bg-gray-100 text-gray-700', label: 'Not Started' };
        case 'on_hold':
            return { color: 'bg-yellow-100 text-yellow-700', label: 'On Hold' };
        case 'cancelled':
            return { color: 'bg-red-100 text-red-700', label: 'Cancelled' };
        default:
            return { color: 'bg-gray-100 text-gray-700', label: status };
    }
};

export const getDocStatusConfig = (status: DocStatus) => {
    switch (status) {
        case 'published':
            return { color: 'bg-green-100 text-green-700', label: 'Published' };
        case 'draft':
            return { color: 'bg-yellow-100 text-yellow-700', label: 'Draft' };
        case 'archived':
            return { color: 'bg-gray-100 text-gray-700', label: 'Archived' };
    }
}


export const getMeetingStatusConfig = (status: MeetingStatus) => {
    switch (status) {
        case 'scheduled':
            return { color: 'bg-blue-100 text-blue-700', label: 'Scheduled' };
        case 'in_progress':
            return { color: 'bg-yellow-100 text-yellow-700', label: 'In Progress' };
        case 'completed':
            return { color: 'bg-green-100 text-green-700', label: 'Completed' };
        case 'cancelled':
            return { color: 'bg-red-100 text-red-700', label: 'Cancelled' };
        default:
            return { color: 'bg-red-100 text-red-700', label: 'Cancelled' };
    }
};

export const getMeetingTypeConfig = (status: MeetingType) => {
    switch (status) {
        case 'audio':
            return { color: 'bg-blue-100 text-blue-700', label: 'Audio' };
        case 'video':
            return { color: 'bg-yellow-100 text-yellow-700', label: 'Video' };
        case 'in_person':
            return { color: 'bg-green-100 text-green-700', label: 'In person' };
        case 'hybrid':
            return { color: 'bg-red-100 text-red-700', label: 'Hybrid' };
        default:
            return { color: 'bg-red-100 text-red-700', label: 'Hybrid' };
    }
};

export const getMeetingPatternConfig = (status: RecurringPattern) => {
    switch (status) {
        case 'weekly':
            return { color: 'bg-blue-100 text-blue-700', label: 'Weekly' };
        case 'monthly':
            return { color: 'bg-yellow-100 text-yellow-700', label: 'Monthly' };
        case 'daily':
            return { color: 'bg-green-100 text-green-700', label: 'Daily' };
        default:
            return { color: 'bg-red-100 text-red-700', label: 'Daily' };
    }
};


export const getDocTypeConfig = (type: DocType) => {
    switch (type) {
        case 'page':
            return { color: 'bg-blue-100 text-blue-700', label: 'Page' };
        case 'note':
            return { color: 'bg-yellow-100 text-yellow-700', label: 'Note' };
        case 'document':
            return { color: 'bg-green-100 text-green-700', label: 'Document' };
    }
}

export const getStatusIcon = (status: Status) => {
    switch (status) {
        case 'done':
            return <CheckCircle size={16} className="text-green-500" />;
        case 'in_progress':
            return <Circle size={16} className="text-blue-500" />;
        case 'not_started':
            return <Circle size={16} className="text-gray-700" />;
        case 'on_hold':
            return <Circle size={16} className="text-yellow-700" />;
        case 'cancelled':
            return <Circle size={16} className=" text-red-700" />;
        default:
            return <Circle size={16} className=" text-gray-700" />;
    }
};

export const getMeetingTypeIcon = (type: MeetingType) => {
    switch (type) {
        case 'video':
            return <Video size={16} />;
        case 'audio':
            return <Phone size={16} />;
        case 'in_person':
            return <MapPin size={16} />;
        case 'hybrid':
            return <Users size={16} />;
        default:
            return <Calendar size={16} />;
    }
};

export const isOverdue = (dueDate?: Date | string | null): boolean => {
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

export const formatTime = (date: Date | string) => {
    return new Date(date).toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });
};

export const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
};

export const isSameDay = (a: Date, b: Date) => {
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
};

export const toValidDate = (value: unknown): Date | null => {
    const date = new Date(value as string);

    return isNaN(date.getTime()) ? null : date;
};

export const isToday = (value: unknown): boolean => {
    const date = toValidDate(value);

    if (!date) return false;

    return isSameDay(date, new Date());
};

export const isTomorrow = (value: unknown): boolean => {
    const date = toValidDate(value);

    if (!date) return false;

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    return isSameDay(date, tomorrow);
};

export const countWords = (text: string) => {
    if (!text) return 0;
    return text
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .length;
};

export const calcReadingTime = (words: number, wpm = 200, factor = 1) => {
    if (!Number.isFinite(words) || words <= 0) return 0;

    return (words / wpm) * factor;
}

export function getFileIcon(type: string): React.ReactNode {
    const t = type.toLowerCase()

    if (t.startsWith('image/')) return <Image size={16} />
    if (t === 'application/pdf') return <FileText size={16} />
    if (t.includes('word') || t.includes('document')) return <FileText size={16} />
    if (t.includes('sheet') || t.includes('excel') || t.includes('csv')) return <FileSpreadsheet size={16} />
    if (t.includes('zip') || t.includes('rar') || t.includes('7z') || t.includes('archive')) return <Archive size={16} />
    if (t.startsWith('video/')) return <Video size={16} />
    if (t.startsWith('audio/')) return <Music size={16} />
    if (t.includes('text/') || t.includes('javascript') || t.includes('json') || t.includes('xml')) return <Code2
        size={16} />
    return <File size={16} />
}

export function getFileColor(type: string): string {
    const t = type.toLowerCase()
    if (t.startsWith('image/')) return 'var(--twg-purple)'
    if (t === 'application/pdf') return '#ef4444'
    if (t.includes('word') || t.includes('document')) return 'var(--twg-blue)'
    if (t.includes('sheet') || t.includes('excel') || t.includes('csv')) return 'var(--twg-green)'
    if (t.startsWith('video/')) return 'var(--twg-orange)'
    if (t.startsWith('audio/')) return 'var(--twg-purple)'
    return 'var(--twg-text-tertiary)'
}

export const getProjectProgress = (allTasks: number, doneTasks: number) => {
    if (allTasks === 0) return 0;

    return Math.round((doneTasks / allTasks) * 100);
}

export const roleConfig: Record<UserRole, { label: string; icon: React.ReactNode; color: string }> = {
    admin: {
        label: 'Admin',
        icon: <Crown size={11} />,
        color: 'var(--twg-orange)',
    },
    editor: {
        label: 'Editor',
        icon: <Edit2 size={11} />,
        color: 'var(--twg-blue)',
    },
    viewer: {
        label: 'Viewer',
        icon: <Eye size={11} />,
        color: 'var(--twg-text-tertiary)',
    },
}

export function getInitials(username: string) {
    return username.slice(0, 2).toUpperCase()
}

export function getAvatarColor(username: string) {
    const colors = [
        '#2eaadc', '#10B981', '#8B5CF6', '#F59E0B',
        '#EF4444', '#06B6D4', '#84CC16', '#F97316',
    ]
    let hash = 0
    for (let i = 0; i < username.length; i++) {
        hash = username.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
}


export const toDatetimeLocal = (date: Date | string |  null) =>
    date ? new Date(date).toISOString().slice(0, 16) : '';

export const fromDatetimeLocal = (value: string | number): string | undefined => {
    if (!value) return undefined;
    const str = String(value);
    if (str.length === 10) return `${str}T00:00:00.000Z`;
    if (str.length === 16) return `${str}:00.000Z`;
    return undefined;
};
