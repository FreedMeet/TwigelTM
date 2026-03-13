import type { MeetingWithParticipants as Meeting } from "@shared/types/models.ts";
import {
  formatDate,
  formatTime,
  getMeetingStatusConfig,
  getMeetingTypeIcon,
  isToday,
  isTomorrow
} from "../../../utils/utilities.tsx";
import { Clock, Eye, MapPin, Trash2, Users, Video } from "lucide-react";

type Props = {
  meeting: Meeting;
  onView: () => void;
  onDelete: () => void;
}

export const MeetingCardCompact = ({ meeting, onView, onDelete }: Props) => {
  return (
    <div className="twg-meeting-row" onClick={onView} role="button" tabIndex={0}>

      <span className="twg-meeting-row-icon">
        {getMeetingTypeIcon(meeting.type)}
      </span>

      <span className="twg-meeting-row-title">{meeting.title}</span>

      <span className={`twg-meeting-row-badge ${getMeetingStatusConfig(meeting.status).color}`}>
        {getMeetingStatusConfig(meeting.status).label}
      </span>

      {meeting.isRecurring && (
        <span className="twg-meeting-row-badge twg-meeting-row-recurring">
          Repeating
        </span>
      )}

      <span className="twg-meeting-row-meta">
        <Clock size={12} />
        {formatTime(meeting.startTime)}
      </span>

      <span className="twg-meeting-row-meta">
        {isToday(meeting.startTime) ? 'Today' :
          isTomorrow(meeting.startTime) ? 'Tomorrow' :
            formatDate(meeting.startTime)}
      </span>

      <span className="twg-meeting-row-meta">
        <Users size={12} />
        {meeting.participants.length}
        {meeting.participants.length > 0 && (
          <div className="twg-meeting-row-avatars">
            {meeting.participants.slice(0, 3).map(p => (
              <div key={p.id} className="twg-meeting-row-avatar">
                {p.username.charAt(0)}
              </div>
            ))}
            {meeting.participants.length > 3 && (
              <div className="twg-meeting-row-avatar twg-meeting-row-avatar-more">
                +{meeting.participants.length - 3}
              </div>
            )}
          </div>
        )}
      </span>

      {meeting.type === 'video' && meeting.meetingUrl && (
        <a
          href={meeting.meetingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="twg-meeting-row-meta twg-meeting-row-link"
          onClick={(e) => e.stopPropagation()}
        >
          <Video size={12} />
          Join
        </a>
      )}

      {meeting.type === 'in_person' && meeting.location && (
        <span className="twg-meeting-row-meta">
          <MapPin size={12} />
          {meeting.location}
        </span>
      )}

      <div className="twg-meeting-row-spacer" />

      <div className="twg-meeting-row-actions" onClick={(e) => e.stopPropagation()}>
        <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onView}>
          <Eye size={13} />
        </button>
        <button className="twg-btn twg-btn-ghost twg-btn-sm" onClick={onDelete}>
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
};
