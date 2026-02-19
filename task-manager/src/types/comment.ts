import type {UserProfile} from "./user.ts";
import type {Attachment} from "./attachment.ts";

export interface Comment {
    id: number;
    text: string;
    author: UserProfile;
    createdAt: Date;
    updatedAt: Date;
    attachments?: Attachment[];
}