import type { MeetingPattern, MeetingStatus, MeetingType } from "./enums.ts";
import type { UserProfile } from "./user.ts";
import type { Attachment } from "./attachment.ts";
import type { TagOnEntity } from "./tag.ts";

export interface Meeting {
    id: number;
    title: string;
    description: string;
    startTime: Date;
    endTime: Date;
    type: MeetingType;
    status: MeetingStatus;
    organizer: UserProfile;
    participants: UserProfile[];
    location?: string;
    meetingUrl?: string;
    agenda: string[];
    notes?: string;
    attachments: Attachment[];
    createdAt: Date;
    updatedAt: Date;
    isRecurring: boolean;
    recurringPattern?: MeetingPattern;
    reminderMinutes: number;
    isFavorite: boolean;
    tags: TagOnEntity[];
    category: string;
}
