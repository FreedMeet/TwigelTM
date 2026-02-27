import type {Meeting} from "../../../types/meeting.ts";
import {type FC, useEffect} from "react";
import {ReadOnlyField} from "../../../components/FieldWrapper.tsx";
import {
    getMeetingPatternConfig,
    getMeetingStatusConfig,
    getMeetingTypeConfig,
    isOverdue
} from "../../../utils/utilities.tsx";
import {formatDate} from "../../../utils/formatDate.ts";
import {CommentsSection} from "../../../components/CommentSection.tsx";
import type {Comment} from "../../../types/comment.ts";
import {Attachments} from "../../../components/Attachments/Attachments.tsx";

export const MeetingViewForm: FC<{ meeting: Meeting, comments?: Comment[] }> = ({meeting, comments}) => {

    useEffect(() => {
        console.log(meeting)
    }, [meeting]);
    return (
        <div className="twg-meeting-form">
            <div className="twg-form-section">

                <ReadOnlyField
                    label="Description"
                    value={meeting.description || '—'}
                    className="whitespace-pre-wrap"
                    icon="file-text"
                />

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Status" value={getMeetingStatusConfig(meeting.status).label || '—'}
                                   className={getMeetingStatusConfig(meeting.status).color} icon="activity"/>

                    <ReadOnlyField label="Type" value={getMeetingTypeConfig(meeting.type).label || '—'}
                                   className={getMeetingTypeConfig(meeting.type).color} icon="clipboard-type"/>
                </div>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField
                        label="Start Time"
                        value={formatDate(meeting.startTime)} icon="calendar-check"
                        className="twg-date"/>
                    <ReadOnlyField
                        label="End Time"
                        value={formatDate(meeting.endTime)}
                        icon="calendar-x"
                        className={`twg-date twg-due-date ${isOverdue(meeting.endTime) ? 'overdue' : ''}`}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Location" value={meeting.location || '—'} icon="map-pin"/>
                    <ReadOnlyField label="Meeting URL"
                                   value={
                                       meeting.meetingUrl ? (
                                           <a
                                               href={meeting.meetingUrl}
                                               target="_blank"
                                               rel="noopener noreferrer"
                                               className="twg-link"
                                           >
                                               {meeting.meetingUrl}
                                           </a>
                                       ) : ("—")
                                   }
                                   icon="link"/>
                </div>

                <ReadOnlyField label="Agenda" value={
                    meeting.agenda && meeting.agenda.length > 0 ? (
                        <ul className="twg-list-disc twg-pl-4">
                            {meeting.agenda.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    ) : (
                        "—"
                    )
                } icon="calendar-range"/>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Is Recurring" value={meeting.isRecurring ? 'Yes' : 'No'}
                                   icon="calendar-sync"/>

                    {meeting.recurringPattern && (
                        <ReadOnlyField label="Recurring Pattern"
                                       value={getMeetingPatternConfig(meeting.recurringPattern).label || '—'}
                                       icon="clipboard-type"
                                       className={getMeetingPatternConfig(meeting.recurringPattern).color}/>
                    )}

                </div>

                <div className="twg-form-row twg-gap-4">
                    <ReadOnlyField label="Reminder Minutes" value={meeting.reminderMinutes || '—'}
                                   icon="timer"/>
                </div>

                <Attachments entity="meetings" entityId={meeting.id} />

                {comments && (
                    <CommentsSection
                        entity="meetings"
                        entityId={meeting.id}
                    />
                )}
            </div>
        </div>
    )
}