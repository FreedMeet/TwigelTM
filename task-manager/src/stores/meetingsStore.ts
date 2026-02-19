import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import type {Meeting} from "../types/meeting.ts";
import {ApiException} from "../helpers/api.ts";
import {meetingsApi} from "../api/meetings.ts";


interface MeetingsState {
    meetings: Meeting[];
    meetingsMap: Record<string, Meeting>;

    currentMeeting: Meeting | null;

    loading: boolean;
    error: string | null;

    fetchMeetings: (teamspaceId: number) => Promise<void>;
    fetchMeetingById: (teamspaceId: number, meetingId: string) => Promise<void>;
    clearCurrentMeeting: () => void;
}


export const useMeetingsStore = create<MeetingsState>()(
    devtools((set, get) => ({
        meetings: [],
        meetingsMap: {},
        currentMeeting: null,

        loading: false,
        error: null,

        fetchMeetings: async (teamspaceId: number) => {
            set({loading: true, error: null});

            try {
                const data = await meetingsApi.getAll(teamspaceId);

                const map = data.reduce<Record<string, Meeting>>((acc, meeting) => {
                    acc[meeting.id] = meeting;
                    return acc;
                }, {});

                set({
                    meetings: data,
                    meetingsMap: map,
                    loading: false,
                });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load meetings';

                set({
                    error: errorMessage,
                    loading: false,
                });
            }
        },

        fetchMeetingById: async (teamspaceId: number, meetingId: number) => {
            const {meetingsMap} = get();

            if (meetingsMap[meetingId]) {
                set({currentMeeting: meetingsMap[meetingId]});
                return;
            }

            set({loading: true, error: null});

            try {
                const meeting = await meetingsApi.getById(teamspaceId, meetingId);

                set(state => ({
                    currentMeeting: meeting,
                    meetingsMap: {
                        ...state.meetingsMap,
                        [meeting.id]: meeting,
                    },
                    loading: false,
                }));
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load meeting';

                set({
                    error: errorMessage,
                    loading: false,
                });
            }
        },

        clearCurrentProject: () => {
            set({currentMeeting: null});
        },
    }))
);
