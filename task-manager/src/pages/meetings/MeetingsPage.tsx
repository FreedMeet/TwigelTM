import { filterAndSortItems } from "../../utils/filterAndSort.ts";
import { meetingConfig } from "../../lib/filtersConfigs.ts";
import { useMeetingsStore } from "../../stores/meetingsStore.ts";
import { useEffect, useMemo, useState, useCallback } from "react";
import type { SortByEnum } from "../../types/enums.ts";
import type { MeetingStatus } from "@shared/types/enums.ts"
import { Header } from "../../components/Header.tsx";
import { Filters } from "../../components/Filters.tsx";
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { MeetingCard } from "./components/MeetingCard.tsx";
import { MeetingCardCompact } from "./components/MeetingCompactCard.tsx";
import MeetingsEmptyState from "./components/MeetingsEmptyState.tsx";
import type { MeetingWithParticipants as Meeting } from "@shared/types/models.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import { MeetingViewForm } from "./components/MeetingViewForm.tsx";
import { MeetingNewForm } from "./components/MeetingNewForm.tsx";
import { useUiStore } from "../../stores/uiStore.ts";

export const MeetingsPage = () => {

    const [searchQuery, setSearchQuery] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<MeetingStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("createdAt");

    const { viewMode, setViewMode, openAside } = useUiStore();
    const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId())
    const { loading, error, meetings, fetchMeetings, clearCurrentMeeting, deleteMeeting } = useMeetingsStore();

    const [viewingMeetingId, setViewingMeetingId] = useState<number | null>(null);
    const [showCreateModal, setShowCreateModal] = useState<boolean>(false);


    const filteredMeetings = useMemo(() => {
        return filterAndSortItems(meetings, meetingConfig, {
            searchQuery: searchQuery,
            meetingStatus: statusFilter,
            sortBy: sortBy
        });
    }, [meetings, searchQuery, statusFilter, sortBy])

    const viewingMeeting = useMemo(
        () => meetings.find(p => p.id === viewingMeetingId) ?? null,
        [meetings, viewingMeetingId]
    );

    const asideMeeting = useMemo(
        () => viewingMeeting ?? filteredMeetings[0] ?? null,
        [viewingMeeting, filteredMeetings]
    );

    const viewMeetingEvent = useCallback((meeting: Meeting) => {
        if (showCreateModal) {
            setShowCreateModal(false);
        }
        setViewingMeetingId(meeting.id)
    }, [showCreateModal, setViewingMeetingId]);

    useEffect(() => {
        if (showCreateModal || !asideMeeting) {
            openAside("New Meeting", <MeetingNewForm onSuccess={viewMeetingEvent} />);
            return;
        }
        openAside(asideMeeting.title, <MeetingViewForm meeting={asideMeeting} />);
    }, [asideMeeting, openAside, showCreateModal, viewMeetingEvent]);

    const closeHandler = () => {
        setShowCreateModal(false);
        setViewingMeetingId(null);
        clearCurrentMeeting();
    }

    useEffect(() => {
        void fetchMeetings(currentTeamspaceId);
    }, [fetchMeetings, currentTeamspaceId]);

    return (
        <div className="twg-meetings-manager">

            <Header title="Meetings" filteredCount={filteredMeetings.length} totalCount={meetings.length}
                viewMode={viewMode} onViewModeChange={setViewMode} onCreateClick={() => setShowCreateModal(true)} />

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} meetingsFilter={statusFilter}
                setMeetingsFilter={setStatusFilter} sortBy={sortBy} setSortBy={setSortBy} />

            {loading && <MeetingsEmptyState type="loading" />}
            {error && <MeetingsEmptyState type="error" message={error} />}
            {!loading && !error && filteredMeetings.length === 0 && (
                <MeetingsEmptyState type="empty" />
            )}

            <div className={`twg-meetings-${viewMode}`}>
                {filteredMeetings.map(meeting => (
                    viewMode === "list"
                        ? <MeetingCardCompact
                            key={meeting.id}
                            meeting={meeting}
                            onView={() => viewMeetingEvent(meeting)}
                            onDelete={() => deleteMeeting(currentTeamspaceId, meeting.id)}
                        />
                        : <MeetingCard
                            key={meeting.id}
                            meeting={meeting}
                            onView={() => viewMeetingEvent(meeting)}
                            onDelete={() => { }}
                        />
                ))}
            </div>

            {viewMode === "grid" && (
                <SlidePanel
                    isOpen={showCreateModal || !!viewingMeeting}
                    onClose={closeHandler}
                    title={viewingMeeting ? viewingMeeting.title : "New Meeting"}
                    width="xl"
                >
                    {showCreateModal && (
                        <MeetingNewForm
                            onClose={() => setShowCreateModal(false)}
                            onSuccess={() => setShowCreateModal(false)}
                        />
                    )}

                    {viewingMeetingId && viewingMeeting && (
                        <MeetingViewForm meeting={viewingMeeting} />
                    )}
                </SlidePanel>
            )}
        </div>
    )
}
