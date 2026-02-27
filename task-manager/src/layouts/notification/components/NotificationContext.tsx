import { createContext, useContext, useEffect, useState } from 'react';
import type { Notification } from '../../../types/notification.ts';

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    removeNotification: (id: string) => void;
    clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) throw new Error('useNotifications must be used within a NotificationProvider');
    return context;
};

const DEMO_NOTIFICATIONS: Notification[] = [
    {
        id: '1',
        type: 'success',
        title: 'Task Completed',
        message: 'Website redesign task has been completed successfully.',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        read: false,
        metadata: { taskId: '1' }
    },
    {
        id: '2',
        type: 'warning',
        title: 'Project Deadline Approaching',
        message: 'Mobile app development project is due in 3 days.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        read: false,
        metadata: { projectId: '2' }
    },
    {
        id: '3',
        type: 'info',
        title: 'New Team Member',
        message: 'John Doe has joined the Website Redesign project.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
        read: true,
        metadata: { projectId: '1', userId: '4' }
    }
];

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem('twg-notifications');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setNotifications(parsed.map((n: any) => ({ ...n, timestamp: new Date(n.timestamp) })));
            } catch {
                setNotifications(DEMO_NOTIFICATIONS);
            }
        } else {
            setNotifications(DEMO_NOTIFICATIONS);
            localStorage.setItem('twg-notifications', JSON.stringify(DEMO_NOTIFICATIONS));
        }
    }, []);

    const save = (updated: Notification[]) => {
        setNotifications(updated);
        localStorage.setItem('twg-notifications', JSON.stringify(updated));
    };

    const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
        save([{ ...notification, id: Date.now().toString(), timestamp: new Date(), read: false }, ...notifications]);
    };

    return (
        <NotificationContext.Provider value={{
            notifications,
            unreadCount: notifications.filter(n => !n.read).length,
            addNotification,
            markAsRead: (id) => save(notifications.map(n => n.id === id ? { ...n, read: true } : n)),
            markAllAsRead: () => save(notifications.map(n => ({ ...n, read: true }))),
            removeNotification: (id) => save(notifications.filter(n => n.id !== id)),
            clearAll: () => save([]),
        }}>
            {children}
        </NotificationContext.Provider>
    );
};