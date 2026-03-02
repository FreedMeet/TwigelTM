import {
    Briefcase,
    Home,
    Calendar,
    FileText,
    Search,
    Eye,
    Globe,
    Settings,
    Plus,
    Loader2,
    CheckSquare
} from "lucide-react";
import {Link, useLocation, useNavigate} from "react-router-dom";
import {type FC, useEffect, useState} from "react";
import {useTeamspacesStore} from "../stores/teamspacesStore.ts";
import {useAuthStore} from "../stores/authStore.ts";
import SlidePanel from "../layouts/SlidePanel.tsx";
import {TeamspaceEditForm} from "./Teamspace/TeamspaceEditForm.tsx";

interface SidebarProps {
    collapsed?: boolean;
    onToggleCollapse?: () => void;
}

const Sidebar: FC<SidebarProps> = ({collapsed = false}) => {
    const location = useLocation();
    const pathname = location.pathname;

    const [showTeamspaceSettings, setShowTeamspaceSettings] = useState<boolean>(false)

    const logout = useAuthStore((state) => state.logout);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Ошибка при выходе:', error);
        }
    };

    const {
        teamspaces,
        currentTeamspaceId,
        loading,
        error,
        setCurrentTeamspaceId,
        getCurrentTeamspace,
        fetchTeamspaces,
    } = useTeamspacesStore();

    useEffect(() => {
        void fetchTeamspaces();
    }, [fetchTeamspaces]);

    const currentTeamspace = getCurrentTeamspace()

    console.log(currentTeamspace)

    useEffect(() => {
        if (!loading && teamspaces.length > 0 && currentTeamspaceId === null) {
            setCurrentTeamspaceId(teamspaces[0].id);
        }
    }, [loading, teamspaces, currentTeamspaceId, setCurrentTeamspaceId]);

    const isActive = (to: string) => {
        const path = `/${to}`;
        return pathname === path || pathname.startsWith(path + "/");
    };

    const sections = [
        {to: "", name: "Home", icon: Home},
        {to: "projects", name: "Projects", icon: Briefcase},
        {to: "tasks", name: "Tasks", icon: CheckSquare},
        {to: "meetings", name: "Meetings", icon: Calendar},
        {to: "docs", name: "Docs", icon: FileText},
    ];

    const tools = [
        {id: "search", name: "Search", icon: Search},
        {id: "view", name: "View", icon: Eye},
        {id: "language", name: "Language", icon: Globe},
    ];

    return (
        <div className={`twg-sidebar ${collapsed ? "collapsed" : ""}`}>
            {/* Header */}
            <div className="twg-sidebar-header">
                <div className="twg-flex twg-items-center twg-gap-2 twg-w-full">
                    {loading ? (
                        <div className="twg-teamspace-select twg-flex twg-items-center twg-gap-2 twg-opacity-70">
                            <Loader2 size={16} className="twg-animate-spin"/>
                            <span>Loading...</span>
                        </div>
                    ) : error ? (
                        <div className="twg-teamspace-select twg-text-red-500 twg-text-sm">
                            Error: {error}
                        </div>
                    ) : (
                        <select
                            className="twg-teamspace-select twg-w-full"
                            value={currentTeamspaceId ?? ""}
                            onChange={(e) => {
                                const val = e.target.value;
                                setCurrentTeamspaceId(val === "" ? null : Number(val));
                            }}
                            disabled={teamspaces.length === 0}
                        >
                            <option value="No teamspaces" disabled>
                                {teamspaces.length === 0 ? "No teamspaces" : "Select teamspace..."}
                            </option>
                            {teamspaces.map((ts) => (
                                <option key={ts.id} value={ts.id}>
                                    {ts.name}
                                    {ts.id === 0 && " (Personal)"}
                                </option>
                            ))}
                        </select>
                    )}
                </div>

                <button
                    className="twg-btn twg-btn-ghost twg-btn-sm"
                    onClick={() => setShowTeamspaceSettings(true)}
                    title="Collapse sidebar"
                >
                    <Settings size={16}/>
                </button>
            </div>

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
                                    <Icon size={16}/>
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
                                    <Icon size={16}/>
                                </div>
                                <div className="twg-sidebar-item-text">{tool.name}</div>
                            </div>
                        );
                    })}
                </div>

                <div className="twg-sidebar-section">
                    <button className="twg-btn twg-btn-primary twg-btn-sm twg-w-full">
                        <Plus size={16}/>
                        {!collapsed && <span>New Page</span>}
                    </button>
                </div>

                <div className="twg-sidebar-section">
                    <button onClick={handleLogout} className="twg-btn twg-btn-primary twg-btn-sm twg-w-full">
                        Logout
                    </button>
                </div>

                {currentTeamspace && (
                    <SlidePanel isOpen={showTeamspaceSettings} title={"Teamspace Settings"}
                                onClose={() => setShowTeamspaceSettings(false)} width="xl">
                        <TeamspaceEditForm teamspace={currentTeamspace}/>
                    </SlidePanel>
                )}


            </div>
        </div>
    );
};

export default Sidebar;