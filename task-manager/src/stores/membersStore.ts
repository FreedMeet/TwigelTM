import type { MemberWithUser as TeamspaceUsersRole } from "@shared/types/models.ts";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { membersApi } from "../api/members.ts";
import { ApiException } from "../helpers/api.ts";
import type { AddTeamspaceMemberDto, UpdateTeamspaceMemberRoleDto } from "@shared/schemas/member.schemas.ts";

interface MembersState {
    members: TeamspaceUsersRole[]
    membersMap: Record<string, TeamspaceUsersRole>

    currentMember: TeamspaceUsersRole | null;

    loading: boolean
    error: string | null

    fetchMembers: (teamspaceId: number) => Promise<void>
    fetchMemberById: (teamspaceId: number, userId: number) => Promise<void>
    addMember: (teamspaceId: number, dto: AddTeamspaceMemberDto) => Promise<void>
    updateMember: (teamspaceId: number, userId: number,
        dto: UpdateTeamspaceMemberRoleDto) => Promise<TeamspaceUsersRole | null>
    removeMember: (teamspaceId: number, userId: number) => Promise<void>
}

export const useMembersStore = create<MembersState>()(
    devtools((set, get) => ({
        members: [],
        membersMap: {},

        loading: false,
        error: null,

        fetchMembers: async (teamspaceId: number) => {
            set({ loading: true, error: null })

            try {
                const data = await membersApi.getAll(teamspaceId)

                const map = data.reduce<Record<string, TeamspaceUsersRole>>((acc, member) => {
                    acc[member.id] = member;
                    return acc;
                }, {});

                set({
                    members: data,
                    membersMap: map,
                    loading: false,
                });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load members';

                set({
                    error: errorMessage,
                    loading: false,
                });
            }
        },

        fetchMemberById: async (teamspaceId: number, userId: number) => {
            const { membersMap } = get();

            if (membersMap[userId]) {
                set({ currentMember: membersMap[userId] });
                return;
            }

            set({ loading: true, error: null });

            try {
                const member = await membersApi.getById(teamspaceId, userId);

                set(state => ({
                    currentMember: member,
                    membersMap: { ...state.membersMap, [member.id]: member },
                    loading: false,
                }));
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load member';

                set({ error: errorMessage, loading: false });
            }
        },

        addMember: async (teamspaceId: number, dto: AddTeamspaceMemberDto) => {
            set({ loading: true, error: null })

            try {
                const member = await membersApi.add(teamspaceId, dto)

                set(state => ({
                    members: [...state.members, member],
                    membersMap: { ...state.membersMap, [member.id]: member },
                    loading: false,
                }))

                return member
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to add member';

                set({
                    error: errorMessage,
                })
            }
        },

        updateMember: async (teamspaceId: number, userId: number,
            dto: UpdateTeamspaceMemberRoleDto) => {
            set({ loading: true, error: null })

            try {
                const member = await membersApi.update(teamspaceId, userId, dto)

                set(state => ({
                    members: state.members.map(m => m.id === userId ? member : m),
                    membersMap: { ...state.membersMap, [member.id]: member },
                    loading: false,
                }))

                return member
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to update member';

                set({
                    error: errorMessage,
                })
            }
        },

        deleteMember: async (teamspaceId: number, userId: number) => {
            set({ loading: true, error: null })

            try {
                await membersApi.remove(teamspaceId, userId);

                set(state => ({
                    members: state.members.filter(m => m.user !== null && m.user.id !== userId),
                    membersMap: Object.fromEntries(
                        Object.entries(state.membersMap).filter(([key]) => key !== String(userId))
                    ),
                    loading: false,
                }));

                return true;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to delete member';

                set({ error: errorMessage, loading: false });
                return false;
            }
        }

    }))
)
