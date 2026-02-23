import * as api from "../helpers/api.ts";
import type {Meeting} from "../types/meeting.ts";
import type {MeetingPattern, MeetingStatus, MeetingType} from "../types/enums.ts";

export interface CreateMeetingDto {
    title: string;
    description?: string;
    startTime: Date;
    endTime: Date;
    type: MeetingType;
    status: MeetingStatus;
    location?: string;
    meetingUrl?: string;
    agenda: string[];
    notes?: string;
    isRecurring: boolean;
    recurringPattern?: MeetingPattern;
    reminderMinutes: number;
    category?: string;
    organizerId: number;
    participantsIds: number[];
}

export type UpdateMeetingDto = Partial<Omit<CreateMeetingDto, 'teamspaceId'>>

export const meetingsApi = {

    getAll(teamspaceId: number): Promise<Meeting[]> {
        return api.apiGet<Meeting[]>(`/teamspaces/${teamspaceId}/meetings`, true)
    },

    getById(teamspaceId: number, meetingId: number): Promise<Meeting> {
        return api.apiGet<Meeting>(`/teamspaces/${teamspaceId}/meetings/${meetingId}`, true)
    },

    create(teamspaceId: number, dto: CreateMeetingDto): Promise<Meeting> {
        return api.apiPost<Meeting>(`/teamspaces/${teamspaceId}/meetings`, dto, true)
    },

    update(teamspaceId: number, meetingId: number, dto: UpdateMeetingDto): Promise<Meeting> {
        return api.apiPatch<Meeting>(`/teamspaces/${teamspaceId}/meetings/${meetingId}`, dto, true)
    },

    delete(teamspaceId: number, meetingId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/meetings/${meetingId}`, true)
    },
}
