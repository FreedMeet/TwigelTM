import type {CreateMeetingDto, UpdateMeetingDto} from "@shared/schemas/meeting.schemas.ts";
import * as api from "../helpers/api.ts";
import type {MeetingDto} from "@shared/schemas/response.schemas.ts";


export const meetingsApi = {

    getAll(teamspaceId: number): Promise<MeetingDto[]> {
        return api.apiGet<MeetingDto[]>(`/teamspaces/${teamspaceId}/meetings`, true)
    },

    getById(teamspaceId: number, meetingId: number): Promise<MeetingDto> {
        return api.apiGet<MeetingDto>(`/teamspaces/${teamspaceId}/meetings/${meetingId}`, true)
    },

    create(teamspaceId: number, dto: CreateMeetingDto): Promise<MeetingDto> {
        return api.apiPost<MeetingDto>(`/teamspaces/${teamspaceId}/meetings`, dto, true)
    },

    update(teamspaceId: number, meetingId: number, dto: UpdateMeetingDto): Promise<MeetingDto> {
        return api.apiPatch<MeetingDto>(`/teamspaces/${teamspaceId}/meetings/${meetingId}`, dto, true)
    },

    delete(teamspaceId: number, meetingId: number): Promise<void> {
        return api.apiDelete<void>(`/teamspaces/${teamspaceId}/meetings/${meetingId}`, true)
    },
}
