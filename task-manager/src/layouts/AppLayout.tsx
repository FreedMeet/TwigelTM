import { Outlet } from 'react-router-dom'
import Sidebar from "../components/Sidebar.tsx";
import {MainHeader} from "../components/MainHeader.tsx";

export function AppLayout() {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <main className="flex-1 p-6 overflow-auto">
                <MainHeader />
                <Outlet />
            </main>
        </div>
    )
}
