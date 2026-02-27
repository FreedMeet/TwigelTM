import { useEffect } from 'react';
import { Check, AlertTriangle, X, Info } from 'lucide-react';
import type { Notification } from '../../../types/notification.ts';

const getIcon = (type: Notification['type']) => {
    switch (type) {
        case 'success': return <Check size={20} className="text-green-500" />;
        case 'warning': return <AlertTriangle size={20} className="text-yellow-500" />;
        case 'error': return <X size={20} className="text-red-500" />;
        default: return <Info size={20} className="text-blue-500" />;
    }
};

export const NotificationToast: React.FC<{ notification: Notification; onClose: () => void }> = ({ notification, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className={`twg-notification-toast twg-notification-toast-${notification.type}`}>
            <div className="twg-notification-toast-icon">{getIcon(notification.type)}</div>
            <div className="twg-notification-toast-content">
                <h4 className="twg-notification-toast-title">{notification.title}</h4>
                <p className="twg-notification-toast-message">{notification.message}</p>
            </div>
            <button className="twg-notification-toast-close" onClick={onClose}>
                <X size={16} />
            </button>
        </div>
    );
};