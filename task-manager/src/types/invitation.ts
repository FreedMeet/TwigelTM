import type {InvitationStatus, UserRole} from "./enums.ts";

export interface Invitation {
    id: number
    email?: string
    token: string
    status:    InvitationStatus
    role: UserRole
    expiresAt: Date
    createdAt: Date
    teamspaceId: number
    invitedById: number
    invitedUserId?: number
}