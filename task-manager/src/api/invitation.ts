import * as api from '../helpers/api.ts'
import type {UserRole} from "../types/enums.ts";
import type {Invitation} from "../types/invitation.ts";

export type CreateInvitationDto =
    | { userId: number; role: UserRole }
    | { email: string; role: UserRole }

export const invitationApi = {
    getAll(teamspaceId: number): Promise<Invitation[]> {
        return api.apiGet<Invitation[]>(`/teamspaces/${teamspaceId}/invitations`, true)
    },

    create(teamspaceId: number, dto: CreateInvitationDto): Promise<Invitation> {
        return api.apiPost<Invitation>(`/teamspaces/${teamspaceId}/invitations`, dto, true)
    },

    revoke(teamspaceId: number, invitationId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/invitations/${invitationId}`, true)
    },

    getByToken(token: string): Promise<Invitation> {
        return api.apiGet<Invitation>(`/invitations/${token}`)
    },


    accept(token: string): Promise<Invitation> {
        return api.apiPost<Invitation>(`/invitations/${token}/accept`, {}, true)
    },

    decline(token: string): Promise<void> {
        return api.apiPost<void>(`/invitations/${token}/decline`, {}, true)
    },
}