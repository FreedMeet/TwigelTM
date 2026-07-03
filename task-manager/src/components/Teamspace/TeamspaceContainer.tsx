import { TeamspaceEditForm } from "./TeamspaceEditForm.tsx";
import { TeamspaceCreateForm } from "./TeamspaceCreateForm.tsx";
import { Settings, Plus } from "lucide-react";
import { useEffect } from "react";
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { useAuthStore } from "../../stores/authStore.ts";
import { useMembersStore } from "../../stores/membersStore.ts";
import { useAsideStore } from "../../stores/asideStore.ts";

export const TeamspaceContainer = () => {
    const {
        teamspaces, error,
        setCurrentTeamspaceId, getCurrentTeamspace,
        updateTeamspace, createTeamspace, deleteTeamspace, loading
    } = useTeamspacesStore();
    const { user } = useAuthStore();
    const { members, fetchMembers, updateMember } = useMembersStore();
    const { replaceRoot, closeAside } = useAsideStore();
    const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId());

    useEffect(() => {
        void fetchMembers(currentTeamspaceId);
    }, [fetchMembers, currentTeamspaceId]);

    const currentTeamspace = getCurrentTeamspace();

    const openSettings = () => {
        if (!currentTeamspace || !user) return;
        replaceRoot("Teamspace Settings",
            <TeamspaceEditForm
                teamspaceId={currentTeamspaceId}
                updateTeamspace={updateTeamspace}
                deleteTeamspace={deleteTeamspace}
                members={members}
                updateMember={updateMember}
                currentUser={user}
                loading={loading}
            />
        );
    };

    const openCreateForm = () => {
        replaceRoot("New Teamspace",
            <TeamspaceCreateForm
                createTeamspace={createTeamspace}
                onSuccess={() => closeAside()}
            />
        );
    };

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
                onClick={openSettings}
                title="Teamspace settings"
            >
                <Settings size={16} />
            </button>
            <button
                className="twg-btn twg-btn-ghost twg-btn-sm"
                onClick={openCreateForm}
                title="Create teamspace"
            >
                <Plus size={16} />
            </button>
        </div>
    );
};
