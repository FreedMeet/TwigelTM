import {
    Calendar, CheckCircle, FileText, Plus
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useProjectsStore } from "../../stores/projectsStore.ts";
import { useDocsStore } from "../../stores/docsStore.ts";
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { DashboardHeader } from "./components/DashboardHeader.tsx";
import { DashboardActions } from "./components/DashboardActions.tsx";
import { DashboardStatistics } from "./components/DashboardStatistics.tsx";
import { DashboardProgress } from "./components/DashboardProgress.tsx";
import type { QuickAction } from "../../types/dashboard.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import { ProjectNewForm } from "../projects/components/ProjectNewForm.tsx";
import { DocNewForm } from "../docs/components/DocNewForm.tsx";
import { MeetingNewForm } from "../meetings/components/MeetingNewForm.tsx";
import { TaskNewForm } from "../tasks/components/TaskNewForm.tsx";
import { useTheme } from "../../contexts/Theme/ThemeContext.tsx";
import { useUiStore } from "src/stores/uiStore.ts";
import { useTasksStore } from "src/stores/tasksStore.ts";
import { useMembersStore } from "src/stores/membersStore.ts";
import { useMeetingsStore } from "src/stores/meetingsStore.ts";

type ActiveForm = 'project' | 'task' | 'doc' | 'meeting' | null;

export const DashboardPage = () => {

    const projects = useProjectsStore(state => state.projects);
    const fetchProjects = useProjectsStore(state => state.fetchProjects);
    const fetchAllTasks = useTasksStore(state => state.fetchAllTasks)
    const fetchDocs = useDocsStore(state => state.fetchDocs);
    const fetchMembers = useMembersStore(state => state.fetchMembers)
    const fetchMeetings = useMeetingsStore(state => state.fetchMeetings)

    const { currentTeamspaceId } = useTeamspacesStore();
    const { theme } = useTheme();
    const { viewMode, setViewMode, openAside } = useUiStore();

    const [activeForm, setActiveForm] = useState<ActiveForm>(null);

    useEffect(() => {
        if (currentTeamspaceId) {
            void fetchProjects(currentTeamspaceId);
            void fetchDocs(currentTeamspaceId);
            void fetchAllTasks(currentTeamspaceId)
            void fetchMembers(currentTeamspaceId)
            void fetchMeetings(currentTeamspaceId)
        }
    }, [currentTeamspaceId]);

    useEffect(() => {
        if (viewMode === 'list' && !activeForm) {
            setActiveForm('project');
        }
    }, [viewMode]);

    const closeHandler = useCallback(() => {
        setActiveForm(null);
    }, []);

    const navigate = useNavigate();

    const onSuccessHandler = useCallback((path: string) => {
        setActiveForm(null);
        navigate(path);
    }, [navigate]);

    useEffect(() => {
        if (!activeForm) return;

        if (activeForm === 'project') {
            openAside(
                "Create Project",
                <ProjectNewForm
                    onClose={closeHandler}
                    onSuccess={() => onSuccessHandler('/projects')}
                />
            );

        } else if (activeForm === 'task') {
            openAside(
                "Create Task",
                <TaskNewForm
                    onClose={closeHandler}
                    onSuccess={() => onSuccessHandler('/tasks')}
                />
            );
        } else if (activeForm === 'doc') {
            openAside(
                "Create Document",
                <DocNewForm
                    onClose={closeHandler}
                    onSuccess={() => onSuccessHandler('/docs')}
                    theme={theme}
                />
            );
        } else if (activeForm === 'meeting') {
            openAside(
                "Create Meeting",
                <MeetingNewForm
                    onClose={closeHandler}
                    onSuccess={() => onSuccessHandler('/meetings')}
                />
            );
        }
    }, [activeForm, theme, openAside, closeHandler]);

    const quickActions: QuickAction[] = [
        {
            id: '1',
            title: 'Create Project',
            description: 'New project',
            icon: <Plus size={20} />,
            color: '#3B82F6',
            action: () => setActiveForm('project')
        },
        {
            id: '2',
            title: 'Add Task',
            description: 'New task',
            icon: <CheckCircle size={20} />,
            color: '#10B981',
            action: () => setActiveForm('task')
        },
        {
            id: '3',
            title: 'Schedule Meeting',
            description: 'New meeting',
            icon: <Calendar size={20} />,
            color: '#F59E0B',
            action: () => setActiveForm('meeting')
        },

        {
            id: '4',
            title: 'Create Document',
            description: 'New document',
            icon: <FileText size={20} />,
            color: '#8B5CF6',
            action: () => setActiveForm('doc')
        }
    ];

    const slidePanelTitle =
        activeForm === 'project' ? "Create Project" :
            activeForm === 'task' ? "Create Task" :
                activeForm === 'doc' ? "Create Document" :
                    activeForm === 'meeting' ? "Create Meeting" : "";

    return (
        <div className="twg-company-home">
            <DashboardHeader viewMode={viewMode} onViewModeChange={setViewMode} />

            <DashboardActions quickActions={quickActions} />

            <DashboardStatistics />

            <DashboardProgress projects={projects} />

            {viewMode === 'grid' && (
                <SlidePanel
                    isOpen={!!activeForm}
                    onClose={closeHandler}
                    title={slidePanelTitle}
                    width="xl"
                >
                    {activeForm === 'project' && (
                        <ProjectNewForm onClose={closeHandler} onSuccess={closeHandler} />
                    )}
                    {activeForm === 'task' && (
                        <TaskNewForm onClose={closeHandler} onSuccess={closeHandler} />
                    )}
                    {activeForm === 'doc' && (
                        <DocNewForm onClose={closeHandler} onSuccess={closeHandler} theme={theme} />
                    )}
                    {activeForm === 'meeting' && (
                        <MeetingNewForm onClose={closeHandler} onSuccess={closeHandler} />
                    )}
                </SlidePanel>
            )}
        </div>
    );
};
