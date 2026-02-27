import { useState } from 'react';
import { Bell } from 'lucide-react';
import { useNotifications } from './NotificationContext';
import { NotificationDropdown } from './NotificationDropdown';

export const NotificationBell: React.FC = () => {
    const { unreadCount } = useNotifications();
    const [open, setOpen] = useState(false);

    return (
        <div className="twg-notification-bell">
            <button className="twg-btn twg-btn-ghost twg-btn-sm twg-relative" onClick={() => setOpen(!open)}>
                <Bell size={18} />
                {unreadCount > 0 && (
                    <span className="twg-notification-badge">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>
            {open && <NotificationDropdown onClose={() => setOpen(false)} />}
        </div>
    );
};