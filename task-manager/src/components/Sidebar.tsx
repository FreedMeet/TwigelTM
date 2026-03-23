import {
    Briefcase, Home, Calendar, FileText, CheckSquare
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { type FC } from "react";
import { useAuthStore } from "../stores/authStore.ts";
import { TeamspaceContainer } from "./Teamspace/TeamspaceContainer.tsx";

interface SidebarProps {
    collapsed?: boolean;
    onToggleCollapse?: () => void;
}

const Sidebar: FC<SidebarProps> = ({ collapsed = false }) => {
    const location = useLocation();
    const pathname = location.pathname;


    const navigate = useNavigate();
    const logout = useAuthStore(state => state.logout)
    const user = useAuthStore(state => state.user)

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Ошибка при выходе:', error);
        }
    };

    const isActive = (to: string) => {
        const path = `/${to}`;
        return pathname === path || pathname.startsWith(path + "/");
    };

    const sections = [
        { to: "", name: "Home", icon: Home },
        { to: "projects", name: "Projects", icon: Briefcase },
        { to: "tasks", name: "Tasks", icon: CheckSquare },
        { to: "meetings", name: "Meetings", icon: Calendar },
        { to: "docs", name: "Docs", icon: FileText },
    ];

    return (
        <div className={`twg-sidebar ${collapsed ? "collapsed" : ""}`}>

            <TeamspaceContainer />

            <div className="twg-sidebar-content">
                <div className="twg-sidebar-section">
                    {sections.map((section) => {
                        const Icon = section.icon;
                        return (
                            <Link
                                key={section.to}
                                className={`twg-sidebar-item ${isActive(section.to) ? "active" : ""}`}
                                to={`/${section.to}`}
                            >
                                <div className="twg-sidebar-item-icon">
                                    <Icon size={16} />
                                </div>
                                <div className="twg-sidebar-item-text">{section.name}</div>
                            </Link>
                        );
                    })}
                </div>

                <div className="twg-sidebar-section">
                    <button onClick={handleLogout} className="twg-btn twg-btn-primary twg-btn-sm twg-w-full">
                        Logout from {user?.username}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Sidebar;
