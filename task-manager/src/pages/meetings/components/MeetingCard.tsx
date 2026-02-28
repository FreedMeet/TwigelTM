import type {Meeting} from "../../../types/meeting.ts";
import {
    formatDate,
    formatTime,
    getMeetingStatusConfig,
    getMeetingTypeIcon,
    isToday,
    isTomorrow
} from "../../../utils/utilities.tsx";
import {Clock, Edit, Eye, MapPin, Star, Trash2, Users, Video} from "lucide-react";

type Props = {
    key: number;
    meeting: Meeting;
    onView: () => void;
    onEdit: () => void;
    onDelete: () => void;
}

export const MeetingCard = ({key, meeting, onView, onEdit, onDelete}: Props) => {
    return (
        <div key={key} className="twg-meeting-card">
            <div className="twg-meeting-card-header">
                <div className="twg-meeting-type-icon">
                    {getMeetingTypeIcon(meeting.type)}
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
                        onClick={onView}
                    >
                        <Eye size={14}/>
                    </button>
                    <button
                        className="twg-btn twg-btn-ghost twg-btn-sm"
                        onClick={onEdit}
                    >
                        <Edit size={14}/>
                    </button>
                    <button
                        className="twg-btn twg-btn-ghost twg-btn-sm"
                        onClick={onDelete}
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
                                        {
                                            isToday(meeting.startTime) ? 'Today' :
                                                isTomorrow(meeting.startTime) ? 'Yesterday' :
                                                    formatDate(meeting.startTime)
                                        }
                                    </span>
                </div>

                <div className="twg-meeting-participants">
                    <Users size={14}/>
                    <span>{meeting.participants.length} participants</span>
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
                            Join
                        </a>
                    )}
                    {meeting.type === 'in_person' && meeting.location && (
                        <span className="twg-meeting-location-text">
                                            <MapPin size={14}/>
                            {meeting.location}
                                        </span>
                    )}
                </div>

                <div className="twg-meeting-status">
                                    <span
                                        className={`twg-meeting-status-badge ${getMeetingStatusConfig(meeting.status).color}`}>
                                        {getMeetingStatusConfig(meeting.status).label}
                                    </span>
                    {meeting.isRecurring && (
                        <span className="twg-meeting-recurring-badge">Repeating</span>
                    )}
                </div>
            </div>
        </div>
    )
}