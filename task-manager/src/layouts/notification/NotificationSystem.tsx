import {useEffect, useState} from 'react';
import {NotificationToast} from './components/NotificationToast.tsx';
import type {Notification} from '../../types/notification.ts';

export const NotificationContainer: React.FC = () => {
    const [toasts, setToasts] = useState<Notification[]>([]);

    useEffect(() => {
        const handler = (e: CustomEvent) => setToasts(prev => [...prev, e.detail]);
        window.addEventListener('new-notification', handler as EventListener);
        return () => window.removeEventListener('new-notification', handler as EventListener);
    }, []);

    return (
        <div className="twg-notification-container">
            {toasts.map(n => (
                <NotificationToast
                    key={n.id}
                    notification={n}
                    onClose={() => setToasts(prev => prev.filter(t => t.id !== n.id))}
                />
            ))}
        </div>
    );
};