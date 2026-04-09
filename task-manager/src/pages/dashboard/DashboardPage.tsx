import {
    Calendar, CheckCircle, FileText, Plus
} from "lucide-react";
import {useEffect, useCallback, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import {useProjectsStore} from "../../stores/projectsStore.ts";
import {useDocsStore} from "../../stores/docsStore.ts";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";
import {DashboardHeader} from "./components/DashboardHeader.tsx";
import {DashboardActions} from "./components/DashboardActions.tsx";
import {DashboardStatistics} from "./components/DashboardStatistics.tsx";
import {DashboardProgress} from "./components/DashboardProgress.tsx";
import type {QuickAction} from "../../types/dashboard.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import {ProjectNewForm} from "../projects/components/ProjectNewForm.tsx";
import {DocNewForm} from "../docs/components/DocNewForm.tsx";
import {MeetingNewForm} from "../meetings/components/MeetingNewForm.tsx";
import {TaskNewForm} from "../tasks/components/TaskNewForm.tsx";
import {useUiStore} from "src/stores/uiStore.ts";
import {useAsideStore} from "src/stores/asideStore.ts";
import {useTasksStore} from "src/stores/tasksStore.ts";
import {useMembersStore} from "src/stores/membersStore.ts";
import {useMeetingsStore} from "src/stores/meetingsStore.ts";

export const DashboardPage = () => {
    const projects = useProjectsStore(state => state.projects);
    const fetchProjects = useProjectsStore(state => state.fetchProjects);
    const fetchAllTasks = useTasksStore(state => state.fetchAllTasks);
    const fetchDocs = useDocsStore(state => state.fetchDocs);
    const fetchMembers = useMembersStore(state => state.fetchMembers);
    const fetchMeetings = useMeetingsStore(state => state.fetchMeetings);

    const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId());
    const {viewMode, setViewMode} = useUiStore();
    const {pushAside, replaceRoot, closeAside, isDeep} = useAsideStore();

    const navigate = useNavigate();

    const onSuccessHandler = useCallback((path: string) => {
        closeAside();
        navigate(path);
    }, [navigate, closeAside]);

    const newProjectForm = useCallback(() => (
        <ProjectNewForm
            onClose={closeAside}
            onSuccess={() => onSuccessHandler('/projects')}
        />
    ), [closeAside, onSuccessHandler]);

    useEffect(() => {
        void fetchProjects(currentTeamspaceId, true);
        void fetchDocs(currentTeamspaceId);
        void fetchAllTasks(currentTeamspaceId);
        void fetchMembers(currentTeamspaceId);
        void fetchMeetings(currentTeamspaceId);
    }, [currentTeamspaceId, fetchProjects, fetchDocs, fetchAllTasks, fetchMembers, fetchMeetings]);

    useEffect(() => {
        if (viewMode !== "list") {
            return;
        }
        if (isDeep) return;

        replaceRoot("Create Project", newProjectForm());
    }, [viewMode, isDeep, currentTeamspaceId, replaceRoot, newProjectForm]);

    useEffect(() => {
        return () => {
            if (viewMode === "list") closeAside();
        };
    }, [closeAside, viewMode]);


    const quickActions: QuickAction[] = useMemo(() => [
        {
            id: '1',
            title: 'Create Project',
            description: 'New project',
            icon: <Plus size={20}/>,
            color: '#3B82F6',
            action: () => viewMode === "list"
                ? replaceRoot("Create Project", <ProjectNewForm onClose={closeAside}
                                                                onSuccess={() => onSuccessHandler('/projects')}/>)
                : pushAside("Create Project", <ProjectNewForm onClose={closeAside}
                                                              onSuccess={() => onSuccessHandler('/projects')}/>),
        },
        {
            id: '2',
            title: 'Add Task',
            description: 'New task',
            icon: <CheckCircle size={20}/>,
            color: '#10B981',
            action: () => viewMode === "list"
                ? replaceRoot("Add Task", <TaskNewForm onClose={closeAside}
                                                       onSuccess={() => onSuccessHandler('/tasks')}/>)
                : pushAside("Add Task", <TaskNewForm onClose={closeAside}
                                                     onSuccess={() => onSuccessHandler('/tasks')}/>),
        },
        {
            id: '3',
            title: 'Schedule Meeting',
            description: 'New meeting',
            icon: <Calendar size={20}/>,
            color: '#F59E0B',
            action: () => viewMode === "list"
                ? replaceRoot("Schedule Meeting", <MeetingNewForm onClose={closeAside}
                                                                  onSuccess={() => onSuccessHandler('/meetings')}/>)
                : pushAside("Schedule Meeting", <MeetingNewForm onClose={closeAside}
                                                                onSuccess={() => onSuccessHandler('/meetings')}/>),
        },
        {
            id: '4',
            title: 'Create Document',
            description: 'New document',
            icon: <FileText size={20}/>,
            color: '#8B5CF6',
            action: () => viewMode === "list"
                ? replaceRoot("Create Document", <DocNewForm onClose={closeAside}
                                                             onSuccess={() => onSuccessHandler('/docs')}/>)
                : pushAside("Create Document", <DocNewForm onClose={closeAside}
                                                           onSuccess={() => onSuccessHandler('/docs')}/>),
        },
    ], [viewMode, replaceRoot, pushAside, closeAside, onSuccessHandler]);
    return (
        <div className="twg-company-home">
            <DashboardHeader viewMode={viewMode} onViewModeChange={setViewMode}/>

            <DashboardActions quickActions={quickActions}/>

            <DashboardStatistics/>

            <DashboardProgress projects={projects}/>

            {viewMode === "grid" && <SlidePanel/>}
        </div>
    );
};
