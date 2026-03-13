import {
    Briefcase, Home, Calendar, FileText, Search,
    Eye, Globe, Plus, CheckSquare
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { type FC } from "react";
import { useAuthStore } from "../stores/authStore.ts";
import { TeamspaceContainer } from "./Teamspace/TeamspaceContainer.tsx";
import { FetchButtons } from "./fetchButtons.tsx";

interface SidebarProps {
    collapsed?: boolean;
    onToggleCollapse?: () => void;
}

const Sidebar: FC<SidebarProps> = ({ collapsed = false }) => {
    const location = useLocation();
    const pathname = location.pathname;


    const navigate = useNavigate();
    const logout = useAuthStore(state => state.logout)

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

    const tools = [
        { id: "search", name: "Search", icon: Search },
        { id: "view", name: "View", icon: Eye },
        { id: "language", name: "Language", icon: Globe },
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
                    <div className="twg-sidebar-section-title">Tools</div>
                    {tools.map((tool) => {
                        const Icon = tool.icon;
                        return (
                            <div
                                key={tool.id}
                                className="twg-sidebar-item"
                                onClick={() => console.log(`Open ${tool.name}`)}
                            >
                                <div className="twg-sidebar-item-icon">
                                    <Icon size={16} />
                                </div>
                                <div className="twg-sidebar-item-text">{tool.name}</div>
                            </div>
                        );
                    })}
                </div>

                <div className="twg-sidebar-section">
                    <button className="twg-btn twg-btn-primary twg-btn-sm twg-w-full">
                        <Plus size={16} />
                        {!collapsed && <span>New Page</span>}
                    </button>
                </div>

                <div className="twg-sidebar-section">
                    <button onClick={handleLogout} className="twg-btn twg-btn-primary twg-btn-sm twg-w-full">
                        Logout
                    </button>
                </div>

                <FetchButtons />
            </div>
        </div>
    );
};

export default Sidebar;
