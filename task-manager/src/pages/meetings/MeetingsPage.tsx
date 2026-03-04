import {filterAndSortItems} from "../../utils/filterAndSort.ts";
import {meetingConfig} from "../../lib/filtersConfigs.ts";
import {useMeetingsStore} from "../../stores/meetingsStore.ts";
import {useEffect, useState} from "react";
import type {MeetingStatus, SortByEnum} from "../../types/enums.ts";
import {Header} from "../../components/Header.tsx";
import {Filters} from "../../components/Filters.tsx";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";
import {MeetingCard} from "./components/MeetingCard.tsx";
import MeetingsEmptyState from "./components/MeetingsEmptyState.tsx";
import type {Meeting} from "../../types/meeting.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import {MeetingEditForm} from "./components/MeetingEditForm.tsx";
import {MeetingViewForm} from "./components/MeetingViewForm.tsx";
import {MeetingNewForm} from "./components/MeetingNewForm.tsx";
import {useCommentsStore} from "../../stores/commentsStore.ts";
import {useUiStore} from "../../stores/uiStore.ts";

export const MeetingsPage = () => {

    const [searchQuery, setSearchQuery] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<MeetingStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("createdAt");
    const {viewMode, setViewMode} = useUiStore();
    const {currentTeamspaceId} = useTeamspacesStore();

    const {loading, error, meetings, fetchMeetings, clearCurrentMeeting} = useMeetingsStore();
    const {comments, fetchComments} = useCommentsStore();

    const [editingMeeting, setEditingMeeting] = useState<Meeting | null>();
    const [viewingMeeting, setViewingMeeting] = useState<Meeting | null>();
    const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

    const filteredMeetings = filterAndSortItems(meetings, meetingConfig, {
        searchQuery: searchQuery,
        meetingStatus: statusFilter,
        sortBy: sortBy,
    });

    const closeHandler = () => {
        setShowCreateModal(false);
        setEditingMeeting(null);
        setViewingMeeting(null);
        clearCurrentMeeting();
    }

    const viewMeetingEvent = (meeting: Meeting) => {
        if (currentTeamspaceId) {
            void fetchComments(currentTeamspaceId, 'meetings', meeting.id)
            setViewingMeeting(meeting)
        }
    }

    useEffect(() => {
        if (currentTeamspaceId)
            void fetchMeetings(currentTeamspaceId);
    }, [fetchMeetings, currentTeamspaceId]);

    return (
        <div className="twg-meetings-manager">

            <Header title="Meetings" filteredCount={filteredMeetings.length} totalCount={meetings.length}
                    viewMode={viewMode} onViewModeChange={setViewMode} onCreateClick={() => setShowCreateModal(true)}/>

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} meetingsFilter={statusFilter}
                     setMeetingsFilter={setStatusFilter} sortBy={sortBy} setSortBy={setSortBy}/>

            {loading && <MeetingsEmptyState type="loading"/>}
            {error && <MeetingsEmptyState type="error" message={error}/>}
            {!loading && !error && filteredMeetings.length === 0 && (
                <MeetingsEmptyState type="empty"/>
            )}

            <div className={`twg-meetings-${viewMode}`}>
                {filteredMeetings.map(meeting => (
                    <MeetingCard
                        key={meeting.id}
                        meeting={meeting}
                        onEdit={() => setEditingMeeting(meeting)}
                        onView={() => viewMeetingEvent(meeting)}
                        onDelete={() => {}}
                    />
                ))}
            </div>


            <SlidePanel
                isOpen={showCreateModal || !!editingMeeting || !!viewingMeeting}
                onClose={closeHandler}
                title={
                    viewingMeeting
                        ? viewingMeeting.title
                        : editingMeeting
                            ? "Edit Meeting"
                            : "New Meeting"
                }
                width="xl"
            >
                {showCreateModal && (
                    <MeetingNewForm
                        onClose={() => setShowCreateModal(false)}
                        onSuccess={() => setShowCreateModal(false)}
                    />
                )}

                {viewingMeeting && (
                    <MeetingViewForm
                        meeting={viewingMeeting}
                        comments={comments}
                    />
                )}

                {editingMeeting && (
                    <MeetingEditForm
                        meeting={editingMeeting}
                        onClose={closeHandler}
                        onSuccess={() => setEditingMeeting(null)}
                    />
                )}
            </SlidePanel>
        </div>
    )
}