import SlidePanel from "../../layouts/SlidePanel.tsx";
import { TeamspaceEditForm } from "./TeamspaceEditForm.tsx";
import { TeamspaceCreateForm } from "./TeamspaceCreateForm.tsx";
import { Loader2, Settings, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { useAuthStore } from "../../stores/authStore.ts";
import { useMembersStore } from "../../stores/membersStore.ts";

export const TeamspaceContainer = () => {

    const [showTeamspaceSettings, setShowTeamspaceSettings] = useState<boolean>(false)
    const [showCreateForm, setShowCreateForm] = useState(false)

    const {
        teamspaces, currentTeamspaceId, loading, error,
        setCurrentTeamspaceId, getCurrentTeamspace, fetchTeamspaces,
        updateTeamspace, createTeamspace, deleteTeamspace
    } = useTeamspacesStore();
    const { user } = useAuthStore()
    const { members, fetchMembers, updateMember } = useMembersStore()

    useEffect(() => {
        void fetchTeamspaces();
    }, [fetchTeamspaces]);

    useEffect(() => {
        if (currentTeamspaceId) void fetchMembers(currentTeamspaceId)
    }, [fetchMembers, currentTeamspaceId]);


    useEffect(() => {
        if (!loading && teamspaces.length > 0 && currentTeamspaceId === null) {
            setCurrentTeamspaceId(teamspaces[0].id);
        }
    }, [loading, teamspaces, currentTeamspaceId, setCurrentTeamspaceId]);


    const currentTeamspace = getCurrentTeamspace()

    return (

        <div className="twg-sidebar-header">
            <div className="twg-flex twg-items-center twg-gap-2 twg-w-full">
                {loading ? (
                    <div className="twg-teamspace-select twg-flex twg-items-center twg-gap-2 twg-opacity-70">
                        <Loader2 size={16} className="twg-animate-spin" />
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
                <Settings size={16} />
            </button>
            <button
                className="twg-btn twg-btn-ghost twg-btn-sm"
                onClick={() => setShowCreateForm(true)}
                title="Create teamspace"
            >
                <Plus size={16} />
            </button>

            {currentTeamspace && user && (
                <SlidePanel isOpen={showTeamspaceSettings} title={"Teamspace Settings"}
                    onClose={() => setShowTeamspaceSettings(false)} width="xl">
                    <TeamspaceEditForm
                        teamspace={currentTeamspace} updateTeamspace={updateTeamspace}
                        deleteTeamspace={deleteTeamspace} members={members} updateMember={updateMember}
                        currentUser={user} loading={loading}
                    />
                </SlidePanel>
            )}

            <SlidePanel isOpen={showCreateForm} title="New Teamspace"
                onClose={() => setShowCreateForm(false)} width="xl">
                <TeamspaceCreateForm
                    createTeamspace={createTeamspace}
                    onSuccess={() => setShowCreateForm(false)}
                />
            </SlidePanel>
        </div>

    )
}
