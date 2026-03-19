import SlidePanel from "../../layouts/SlidePanel.tsx";
import { TeamspaceEditForm } from "./TeamspaceEditForm.tsx";
import { TeamspaceCreateForm } from "./TeamspaceCreateForm.tsx";
import { Settings, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { useAuthStore } from "../../stores/authStore.ts";
import { useMembersStore } from "../../stores/membersStore.ts";

export const TeamspaceContainer = () => {
    const [showTeamspaceSettings, setShowTeamspaceSettings] = useState<boolean>(false)
    const [showCreateForm, setShowCreateForm] = useState(false)

    const {
        teamspaces, currentTeamspaceId, error,
        setCurrentTeamspaceId, getCurrentTeamspace,
        updateTeamspace, createTeamspace, deleteTeamspace,
        loading,
    } = useTeamspacesStore();
    const { user } = useAuthStore()
    const { members, fetchMembers, updateMember } = useMembersStore()

    useEffect(() => {
        if (currentTeamspaceId) void fetchMembers(currentTeamspaceId)
    }, [fetchMembers, currentTeamspaceId]);

    const currentTeamspace = getCurrentTeamspace()

    return (
        <div className="twg-sidebar-header">
            <div className="twg-flex twg-items-center twg-gap-2 twg-w-full">
                {error ? (
                    <div className="twg-teamspace-select twg-text-red-500 twg-text-sm">
                        Error: {error}
                    </div>
                ) : (
                    <select
                        className="twg-teamspace-select twg-w-full"
                        value={currentTeamspaceId ?? ""}
                        onChange={(e) => setCurrentTeamspaceId(Number(e.target.value))}
                        disabled={teamspaces.length === 0}
                    >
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
