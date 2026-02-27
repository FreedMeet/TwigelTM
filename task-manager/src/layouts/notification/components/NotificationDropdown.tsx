import { useEffect } from 'react';
import { Bell, X, Check, AlertTriangle, Info, Clock } from 'lucide-react';
import { useNotifications } from './NotificationContext';
import type { Notification } from '../../../types/notification.ts';

const getIcon = (type: Notification['type'], size = 16) => {
    switch (type) {
        case 'success': return <Check size={size} className="text-green-500" />;
        case 'warning': return <AlertTriangle size={size} className="text-yellow-500" />;
        case 'error': return <X size={size} className="text-red-500" />;
        default: return <Info size={size} className="text-blue-500" />;
    }
};

const formatTimestamp = (timestamp: Date) => {
    const diff = Date.now() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
};

export const NotificationDropdown: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { notifications, unreadCount, markAsRead, markAllAsRead, removeNotification } = useNotifications();

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (!(e.target as Element).closest('.twg-notification-dropdown')) onClose();
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [onClose]);

    return (
        <div className="twg-notification-dropdown">
            <div className="twg-notification-header">
                <h3 className="twg-notification-title">Notifications</h3>
                {unreadCount > 0 && (
                    <button className="twg-notification-mark-all" onClick={markAllAsRead}>
                        Mark all as read
                    </button>
                )}
            </div>

            <div className="twg-notification-list">
                {notifications.length === 0 ? (
                    <div className="twg-notification-empty">
                        <Bell size={24} />
                        <p>No notifications</p>
                    </div>
                ) : (
                    notifications.slice(0, 10).map(n => (
                        <div
                            key={n.id}
                            className={`twg-notification-item ${!n.read ? 'unread' : ''}`}
                            onClick={() => markAsRead(n.id)}
                        >
                            <div className="twg-notification-icon">{getIcon(n.type)}</div>
                            <div className="twg-notification-content">
                                <div className="twg-notification-header">
                                    <h4 className="twg-notification-item-title">{n.title}</h4>
                                    <button
                                        className="twg-notification-close"
                                        onClick={(e) => { e.stopPropagation(); removeNotification(n.id); }}
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                                <p className="twg-notification-message">{n.message}</p>
                                <div className="twg-notification-meta">
                                    <span className="twg-notification-time">
                                        <Clock size={12} /> {formatTimestamp(n.timestamp)}
                                    </span>
                                    {n.action && (
                                        <button
                                            className="twg-notification-action"
                                            onClick={(e) => { e.stopPropagation(); n.action?.onClick(); }}
                                        >
                                            {n.action.label}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {notifications.length > 10 && (
                <div className="twg-notification-footer">
                    <button className="twg-notification-view-all">View all notifications</button>
                </div>
            )}
        </div>
    );
};