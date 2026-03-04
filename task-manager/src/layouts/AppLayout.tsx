import { Outlet } from 'react-router-dom'
import Sidebar from "../components/Sidebar.tsx";
import {MainHeader} from "../components/MainHeader.tsx";
import AsidePanel from "./AsidePanel.tsx";
import {useUiStore} from "../stores/uiStore.ts";

export function AppLayout() {

    const {asideContent, asideTitle, viewMode} = useUiStore();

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
