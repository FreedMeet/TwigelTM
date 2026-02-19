import type {ProjectRole, UserStatus} from "./enums.ts";
import type {UserProfile} from "./user.ts";

export interface ProjectMembers {
    id: number
    joinedAt: Date
    projectId: string
    role: ProjectRole
    status: UserStatus
    user: UserProfile
    userId: string
}