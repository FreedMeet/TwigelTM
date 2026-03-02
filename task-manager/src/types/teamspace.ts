import type {UserProfile} from "./user.ts";
import type {UserRole} from "./enums.ts";
import type {Project} from "./project.ts";
import type {Doc} from "./doc.ts";
import type {Meeting} from "./meeting.ts";

export type TeamspaceUsersRole = {
    id: number;
    teamspaceId: number;
    userId: number;
    role: UserRole
}

export interface Teamspace {
    id: number;
    name: string;
    isPrivate: boolean;
    users: UserProfile[];
    userRoles: TeamspaceUsersRole[];
    projects: Project[];
    docs: Doc[];
    meetings: Meeting[]
}

