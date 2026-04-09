import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import {ApiException} from "../helpers/api.ts";
import {meetingsApi} from "../api/meetings.ts";
import type {CreateMeetingDto, UpdateMeetingDto} from '@shared/schemas/meeting.schemas.ts';
import type {MeetingDto} from "@shared/schemas/response.schemas.ts";


interface MeetingsState {
    meetings: MeetingDto[];
    meetingsMap: Record<string, MeetingDto>;

    currentMeeting: MeetingDto | null;

    loading: boolean;
    error: string | null;

    fetchMeetings: (teamspaceId: number) => Promise<void>;
    fetchMeetingById: (teamspaceId: number, meetingId: string) => Promise<void>;
    createMeeting: (teamspaceId: number,
                    dto: CreateMeetingDto) => Promise<MeetingDto | null>;
    updateMeeting: (teamspaceId: number,
                    meetingId: number, dto: UpdateMeetingDto) => Promise<MeetingDto | null>;
    deleteMeeting: (teamspaceId: number,
                    meetingId: number) => Promise<boolean>;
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

                const map = data.reduce<Record<string, MeetingDto>>((acc, meeting) => {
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

        createMeeting: async (teamspaceId: number, dto: CreateMeetingDto) => {
            set({loading: true, error: null});

            try {
                const meeting = await meetingsApi.create(teamspaceId, dto);

                set(state => ({
                    meetings: [...state.meetings, meeting],
                    meetingsMap: {...state.meetingsMap, [meeting.id]: meeting},
                    loading: false,
                }));

                return meeting;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to create meeting';

                set({error: errorMessage, loading: false});
                return null;
            }
        },

        updateMeeting: async (teamspaceId: number, meetingId: number, dto: UpdateMeetingDto) => {
            set({loading: true, error: null});

            try {
                const meeting = await meetingsApi.update(teamspaceId, meetingId, dto);

                set(state => ({
                    meetings: state.meetings.map(m => m.id === meetingId ? meeting : m),
                    meetingsMap: {...state.meetingsMap, [meeting.id]: meeting},
                    currentProject: state.currentMeeting?.id === meetingId ? meeting : state.currentMeeting,
                    loading: false,
                }));

                return meeting;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to update meeting';

                set({error: errorMessage, loading: false});
                return null;
            }
        },

        deleteMeeting: async (teamspaceId: number, meetingId: number) => {
            set({loading: true, error: null});

            try {
                await meetingsApi.delete(teamspaceId, meetingId);

                set(state => ({
                    meetings: state.meetings.filter(m => m.id !== meetingId),
                    meetingsMap: Object.fromEntries(
                        Object.entries(state.meetingsMap).filter(([key]) => key !== String(meetingId))
                    ),
                    currentMeeting: state.currentMeeting?.id === meetingId ? null : state.currentMeeting,
                    loading: false,
                }));

                return true;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to delete meeting';

                set({error: errorMessage, loading: false});
                return false;
            }
        },

        clearCurrentMeeting: () => {
            set({currentMeeting: null});
        },
    }))
);
