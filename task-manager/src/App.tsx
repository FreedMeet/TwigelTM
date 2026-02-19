import {AppLayout} from "./layouts/AppLayout.tsx";
import {
    createBrowserRouter,
    RouterProvider,
} from 'react-router-dom'
import {DashboardPage} from "./pages/dashboard/DashboardPage.tsx";
import {ProjectsPage} from "./pages/projects/ProjectsPage.tsx";
import {TasksPage} from "./pages/tasks/TasksPage.tsx";
import {MeetingsPage} from "./pages/meetings/MeetingsPage.tsx";
import {DocsPage} from "./pages/docs/DocsPage.tsx";
import {LoginPage} from "./pages/auth/LoginPage.tsx";

const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout/>,
        children: [
            {index: true, element: <DashboardPage/>},
            {path: 'login', element: <LoginPage/>},
            {path: 'projects/:projectId/tasks', element: <TasksPage/>},
            {path: 'projects', element: <ProjectsPage/>},
            {path: 'tasks', element: <TasksPage/>},
            {path: 'meetings', element: <MeetingsPage/>},
            {path: 'docs', element: <DocsPage/>},
        ],
    },
])

export const App = () => {
    return <RouterProvider router={router}/>
}
