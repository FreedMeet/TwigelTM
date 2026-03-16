import { AppLayout } from "./layouts/AppLayout.tsx";
import {
    createBrowserRouter,
    RouterProvider,
} from 'react-router-dom'
import { DashboardPage } from "./pages/dashboard/DashboardPage.tsx";
import { ProjectsPage } from "./pages/projects/ProjectsPage.tsx";
import { TasksPage } from "./pages/tasks/TasksPage.tsx";
import { MeetingsPage } from "./pages/meetings/MeetingsPage.tsx";
import { DocsPage } from "./pages/docs/DocsPage.tsx";
import { LoginPage } from "./pages/auth/LoginPage.tsx";
import { AllTasksPage } from "./pages/tasks/AllTasksPage.tsx";
import { InvitePage } from "./pages/auth/InvitePage.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import { NotificationContainer } from "./layouts/notification/NotificationSystem.tsx";
import { NotificationProvider } from "./layouts/notification/components/NotificationContext.tsx";
import { ThemeProvider } from "./contexts/Theme/ThemeProvider.tsx";

const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/invite/:token',
        element: <InvitePage />,
    },
    {
        path: '/',
        element: <ProtectedRoute />,
        children: [
            {
                element: <AppLayout />,
                children: [
                    { index: true, element: <DashboardPage /> },
                    { path: 'projects/:projectId/tasks', element: <TasksPage /> },
                    { path: 'projects', element: <ProjectsPage /> },
                    { path: 'tasks', element: <AllTasksPage /> },
                    { path: 'meetings', element: <MeetingsPage /> },
                    { path: 'docs', element: <DocsPage /> },
                ],
            }
        ],
    },
])

export const App = () => {
    return (
        <ThemeProvider>
            <NotificationProvider>
                <RouterProvider router={router} />
                <NotificationContainer />
            </NotificationProvider>
        </ThemeProvider>
    );
}
