import {apiFetch} from '../helpers/api'
import type {Meeting} from "../types/meeting.ts";

export const meetingsApi = {

    getAll(teamspaceId: number): Promise<Meeting[]> {
        return apiFetch<Meeting[]>(
            `/teamspaces/${teamspaceId}/meetings`,
            {requiresAuth: true}
        )
    },

    getById(
        teamspaceId: number,
        meetingId: number
    ): Promise<Meeting> {
        return apiFetch<Meeting>(
            `/teamspaces/${teamspaceId}/meetings/${meetingId}`,
            {requiresAuth: true}
        )
    },

}
