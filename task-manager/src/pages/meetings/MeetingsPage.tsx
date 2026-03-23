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
import { useAsideStore } from "../../stores/asideStore.ts";

export const MeetingsPage = () => {

    const [searchQuery, setSearchQuery] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<MeetingStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("createdAt");

    const { viewMode, setViewMode } = useUiStore();
    const { pushAside, replaceAside, closeAside } = useAsideStore();
    const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId())
    const { loading, error, meetings, fetchMeetings, clearCurrentMeeting, deleteMeeting } = useMeetingsStore();

    const [viewingMeetingId, setViewingMeetingId] = useState<number | null>(null);
    const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

    const filteredMeetings = useMemo(() => {
        return filterAndSortItems(meetings, meetingConfig, {
            searchQuery,
            meetingStatus: statusFilter,
            sortBy,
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
        setShowCreateModal(false);
        setViewingMeetingId(meeting.id);
    }, []);

    useEffect(() => {
        void fetchMeetings(currentTeamspaceId);
    }, [currentTeamspaceId]);

    useEffect(() => {
        closeAside();
        if (!asideMeeting) {
            pushAside("New Meeting", <MeetingNewForm onSuccess={viewMeetingEvent} />);
        } else {
            pushAside(asideMeeting.title, <MeetingViewForm meeting={asideMeeting} />);
        }
    }, [currentTeamspaceId]);

    useEffect(() => {
        if (showCreateModal || !asideMeeting) {
            replaceAside("New Meeting", <MeetingNewForm onSuccess={viewMeetingEvent} />);
            return;
        }
        replaceAside(asideMeeting.title, <MeetingViewForm meeting={asideMeeting} />);
    }, [asideMeeting, showCreateModal]);

    useEffect(() => {
        return () => closeAside();
    }, []);

    const closeHandler = () => {
        setShowCreateModal(false);
        setViewingMeetingId(null);
        clearCurrentMeeting();
    }

    return (
        <div className="twg-meetings-manager">
            <Header
                title="Meetings"
                filteredCount={filteredMeetings.length}
                totalCount={meetings.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={() => setShowCreateModal(true)}
            />

            <Filters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                meetingsFilter={statusFilter}
                setMeetingsFilter={setStatusFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
            />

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
