import type {UserProfile} from "./user.ts";
import type {TagOnEntity} from "./tag.ts";

export interface Doc {
    id: number;
    title: string;
    content: string;
    type: 'page' | 'document' | 'note';
    status: 'draft' | 'published' | 'archived';
    author: UserProfile;
    createdAt: Date;
    updatedAt: Date;
    tags: TagOnEntity[];
    category: string;
    isFavorite: boolean;
    isPublic: boolean;
    wordCount: number;
    readTime: number;
    lastViewed?: Date;
    views: number;
}
