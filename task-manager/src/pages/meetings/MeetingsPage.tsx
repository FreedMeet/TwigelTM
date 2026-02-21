import {filterAndSortItems} from "../../utils/filterAndSort.ts";
import {meetingConfig} from "../../lib/filtersConfigs.ts";
import {useMeetingsStore} from "../../stores/meetingsStore.ts";
import {useEffect, useState} from "react";
import type {MeetingStatus, MeetingType, SortByEnum} from "../../types/enums.ts";
import {Calendar, Clock, Edit, Eye, MapPin, Phone, Plus, Star, Trash2, Users, Video} from "lucide-react";
import {Header} from "../../components/Header.tsx";
import {Filters} from "../../components/Filters.tsx";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";

export const MeetingsPage = () => {

    const [searchQuery, setSearchQuery] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<MeetingStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("createdAt");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const {currentTeamspaceId} = useTeamspacesStore();

    const meetings = useMeetingsStore(state => state.meetings);
    const fetchMeetings = useMeetingsStore(state => state.fetchMeetings);

    const filteredMeetings = filterAndSortItems(meetings, meetingConfig, {
        searchQuery: searchQuery,
        meetingStatus: statusFilter,
        sortBy: sortBy,
    });

    useEffect(() => {
        if (currentTeamspaceId)
            void fetchMeetings(currentTeamspaceId);
    }, [fetchMeetings, currentTeamspaceId]);

    const getTypeIcon = (type: MeetingType) => {
        switch (type) {
            case 'video':
                return <Video size={16}/>;
            case 'audio':
                return <Phone size={16}/>;
            case 'in-person':
                return <MapPin size={16}/>;
            case 'hybrid':
                return <Users size={16}/>;
            default:
                return <Calendar size={16}/>;
        }
    };

    const getStatusColor = (status: MeetingStatus) => {
        switch (status) {
            case 'scheduled':
                return 'bg-blue-100 text-blue-700';
            case 'in-progress':
                return 'bg-yellow-100 text-yellow-700';
            case 'completed':
                return 'bg-green-100 text-green-700';
            case 'cancelled':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    const formatTime = (date: Date) => {
        return new Date(date).toLocaleTimeString('ru-RU', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const isSameDay = (a: Date, b: Date) => {
        return (
            a.getFullYear() === b.getFullYear() &&
            a.getMonth() === b.getMonth() &&
            a.getDate() === b.getDate()
        );
    };

    const toValidDate = (value: unknown): Date | null => {
        const date = new Date(value as string);

        return isNaN(date.getTime()) ? null : date;
    };

    const isToday = (value: unknown): boolean => {
        const date = toValidDate(value);

        if (!date) return false;

        return isSameDay(date, new Date());
    };

    const isTomorrow = (value: unknown): boolean => {
        const date = toValidDate(value);

        if (!date) return false;

        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);

        return isSameDay(date, tomorrow);
    };

    return (
        <div className="twg-meetings-manager">

            <Header title="Meetings" filteredCount={filteredMeetings.length} totalCount={meetings.length}
                    viewMode={viewMode} onViewModeChange={setViewMode} onCreateClick={function (): void {
                throw new Error("Function not implemented.");
            }}/>

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} meetingsFilter={statusFilter}
                     setMeetingsFilter={setStatusFilter} sortBy={sortBy} setSortBy={setSortBy}/>

            {/* Meetings List */}
            <div className={`twg-meetings-${viewMode}`}>
                {filteredMeetings.length === 0 ? (
                    <div className="twg-empty-state">
                        <Calendar size={48} className="twg-empty-icon"/>
                        <h3 className="twg-empty-title">Нет встреч</h3>
                        <p className="twg-empty-description">
                            Создайте первую встречу, чтобы начать планирование
                        </p>
                        <button
                            className="twg-btn twg-btn-primary"
                        >
                            <Plus size={16}/>
                            Создать встречу
                        </button>
                    </div>
                ) : (
                    filteredMeetings.map(meeting => (
                        <div key={meeting.id} className="twg-meeting-card">
                            <div className="twg-meeting-card-header">
                                <div className="twg-meeting-type-icon">
                                    {getTypeIcon(meeting.type)}
                                </div>

                                <div className="twg-meeting-card-actions">
                                    <button
                                        className="twg-btn twg-btn-ghost twg-btn-sm"
                                    >
                                        <Star size={14}
                                              className={meeting.isFavorite ? 'text-yellow-500 fill-current' : ''}/>
                                    </button>
                                    <button
                                        className="twg-btn twg-btn-ghost twg-btn-sm"
                                    >
                                        <Eye size={14}/>
                                    </button>
                                    <button
                                        className="twg-btn twg-btn-ghost twg-btn-sm"
                                    >
                                        <Edit size={14}/>
                                    </button>
                                    <button
                                        className="twg-btn twg-btn-ghost twg-btn-sm"
                                    >
                                        <Trash2 size={14}/>
                                    </button>
                                </div>
                            </div>

                            <div className="twg-meeting-card-content">
                                <h3 className="twg-meeting-title">{meeting.title}</h3>

                                <p className="twg-meeting-description">
                                    {meeting.description}
                                </p>

                                <div className="twg-meeting-time">
                                    <Clock size={14}/>
                                    <span>
                    {formatTime(meeting.startTime)}
                  </span>
                                    <span className="twg-meeting-date">
                    {isToday(meeting.startTime) ? 'Сегодня' :
                        isTomorrow(meeting.startTime) ? 'Завтра' :
                            formatDate(meeting.startTime)}
                  </span>
                                </div>

                                <div className="twg-meeting-participants">
                                    <Users size={14}/>
                                    <span>{meeting.participants.length} участников</span>
                                    <div className="twg-meeting-participant-avatars">
                                        {meeting.participants.slice(0, 3).map(participant => (
                                            <div key={participant.id} className="twg-meeting-participant-avatar">
                                                {participant.username.charAt(0)}
                                            </div>
                                        ))}
                                        {meeting.participants.length > 3 && (
                                            <div className="twg-meeting-participant-more">
                                                +{meeting.participants.length - 3}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="twg-meeting-location">
                                    {meeting.type === 'video' && meeting.meetingUrl && (
                                        <a href={meeting.meetingUrl} target="_blank" rel="noopener noreferrer"
                                           className="twg-meeting-link">
                                            <Video size={14}/>
                                            Присоединиться
                                        </a>
                                    )}
                                    {meeting.type === 'in-person' && meeting.location && (
                                        <span className="twg-meeting-location-text">
                      <MapPin size={14}/>
                                            {meeting.location}
                    </span>
                                    )}
                                </div>

                                <div className="twg-meeting-status">
                  <span className={`twg-meeting-status-badge ${getStatusColor(meeting.status)}`}>
                    {meeting.status === 'scheduled' ? 'Запланирована' :
                        meeting.status === 'in-progress' ? 'В процессе' :
                            meeting.status === 'completed' ? 'Завершена' : 'Отменена'}
                  </span>
                                    {meeting.isRecurring && (
                                        <span className="twg-meeting-recurring-badge">
                      Повторяется
                    </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}