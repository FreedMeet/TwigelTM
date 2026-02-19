import type {EntityType} from "./enums";
import type {UserProfile} from "./user";

export interface Favorite {
    id: number;
    userId: number;
    user: UserProfile;

    entityId: number
    entityType: EntityType

    createdAt: Date
}