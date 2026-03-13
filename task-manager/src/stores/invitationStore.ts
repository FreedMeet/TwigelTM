import type { Invitation } from "@shared/types/models.ts";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { invitationApi } from "../api/invitation.ts";
import { ApiException } from "../helpers/api.ts";
import type { CreateInvitationDto } from "@shared/schemas/invitation.schemas.ts";

interface InvitationState {
    invitations: Invitation[]
    invitationMap: Record<string, Invitation>
    currentInvitation: Invitation | null

    loading: boolean
    error: string | null

    fetchInvitations: (teamspaceId: number) => Promise<void>
    createInvitation: (teamspaceId: number, dto: CreateInvitationDto) => Promise<Invitation | null>
    revokeInvitation: (teamspaceId: number, invitationId: number) => Promise<boolean>

    getInvitationByToken: (token: string) => Promise<void>
    acceptInvitation: (token: string) => Promise<boolean>
    declineInvitation: (token: string) => Promise<boolean>
}

export const useInvitationStore = create<InvitationState>()(
    devtools((set, get) => ({
        invitations: [],
        invitationMap: {},

        loading: false,
        error: null,

        fetchInvitations: async (teamspaceId: number) => {
            set({ loading: true, error: null })

            try {
                const data = await invitationApi.getAll(teamspaceId)

                const map = data.reduce<Record<string, Invitation>>((acc, invitation) => {
                    acc[invitation.id] = invitation;
                    return acc;
                }, {});

                set({
                    invitations: data,
                    invitationMap: map,
                    loading: false,
                });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load invitations';

                set({ error: errorMessage, loading: false });
            }
        },


        createInvitation: async (teamspaceId: number, dto: CreateInvitationDto) => {
            set({ loading: true, error: null })

            try {
                const invitation = await invitationApi.create(teamspaceId, dto)

                set(state => ({
                    invitations: [...state.invitations, invitation],
                    invitationMap: { ...state.invitationMap, [invitation.id]: invitation },
                    loading: false,
                }))

                return invitation
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to create invitation';

                set({ error: errorMessage, loading: false })
            }
        },

        revokeInvitation: async (teamspaceId: number, invitationId: number) => {
            set({ loading: true, error: null })

            try {
                await invitationApi.revoke(teamspaceId, invitationId);

                set(state => ({
                    invitations: state.invitations.filter(i => i.id !== invitationId),
                    invitationMap: Object.fromEntries(
                        Object.entries(state.invitationMap).filter(([key]) => key !== String(invitationId))
                    ),
                    loading: false,
                }))

                return true;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to revoke invitation';

                set({ error: errorMessage, loading: false });
                return false;
            }
        },

        getInvitationByToken: async (token: string) => {
            const cached = get().invitations.find(i => i.token === token)

            if (cached) {
                set({ currentInvitation: cached })
                return
            }

            set({ loading: true, error: null })

            try {
                const invitation = await invitationApi.getByToken(token);

                set(state => ({
                    currentInvitation: invitation,
                    invitationMap: { ...state.invitationMap, [invitation.id]: invitation },
                    loading: false,
                }))
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load invitation';

                set({ error: errorMessage, loading: false })
            }
        },

        acceptInvitation: async (token: string) => {
            set({ loading: true, error: null })

            try {
                await invitationApi.accept(token)

                set(state => ({
                    currentInvitation: state.currentInvitation
                        ? { ...state.currentInvitation, status: 'accepted' }
                        : null,
                    loading: false,
                }))

                return true
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to accept invitation';

                set({ error: errorMessage, loading: false })
                return false
            }
        },

        declineInvitation: async (token: string) => {
            set({ loading: true, error: null })

            try {
                await invitationApi.decline(token)

                set(state => ({
                    currentInvitation: state.currentInvitation
                        ? { ...state.currentInvitation, status: 'declined' }
                        : null,
                    loading: false,
                }))

                return true
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to decline invitation';

                set({ error: errorMessage, loading: false })
                return false
            }
        },
    }))
)
