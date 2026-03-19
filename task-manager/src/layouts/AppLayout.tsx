import { Outlet } from 'react-router-dom'
import Sidebar from "../components/Sidebar.tsx";
import { MainHeader } from "../components/MainHeader.tsx";
import AsidePanel from "./AsidePanel.tsx";
import { useUiStore } from "../stores/uiStore.ts";
import { useTeamspacesStore } from "../stores/teamspacesStore.ts";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export function AppLayout() {
    const { asideContent, asideTitle, viewMode } = useUiStore();
    const { fetchTeamspaces, currentTeamspaceId, loading } = useTeamspacesStore();

    useEffect(() => {
        void fetchTeamspaces()
    }, [])

    if (loading || !currentTeamspaceId) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="animate-spin" />
            </div>
        )
    }

    return (
        <div className="flex h-screen">
            <Sidebar />
            <main className="flex-1 p-6 overflow-auto">
                <MainHeader />
                <Outlet />
            </main>
            {viewMode === "list" && (
                <AsidePanel title={asideTitle}>
                    {asideContent}
                </AsidePanel>
            )}
        </div>
    )
}
