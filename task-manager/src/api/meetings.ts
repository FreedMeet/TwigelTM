import type { CreateMeetingDto, UpdateMeetingDto } from "@shared/schemas/meeting.schemas.ts";
import * as api from "../helpers/api.ts";
import type { MeetingWithParticipants as Meeting } from "@shared/types/models.ts";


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
