import type { Meeting } from "../../../types/meeting.ts";
import { type FC, useEffect } from "react";
import { EditableField } from "../../../components/FieldWrapper.tsx";
import {
    fromDatetimeLocal,
    getMeetingPatternConfig,
    getMeetingStatusConfig,
    getMeetingTypeConfig,
    toDatetimeLocal
} from "../../../utils/utilities.tsx";
import { formatDate } from "../../../utils/formatDate.ts";
import { CommentsSection } from "../../../components/CommentSection.tsx";
import { Attachments } from "../../../components/Attachments/Attachments.tsx";
import { InlineEditField } from "../../../components/FieldWrapper.tsx";
import type { UpdateMeetingDto } from "../../../api/meetings.ts";
import { useTeamspacesStore } from "../../../stores/teamspacesStore.ts";
import { useMeetingsStore } from "../../../stores/meetingsStore.ts";
import type { MeetingPattern, MeetingStatus, MeetingType } from "../../../types/enums.ts";
import { useCommentsStore } from "../../../stores/commentsStore.ts";

type Props = {
    meeting: Meeting
    onSuccess?: (updated: Meeting) => void
}

const STATUS_OPTIONS: MeetingStatus[] = ['scheduled', 'in_progress', 'completed', 'cancelled'];
const TYPE_OPTIONS: MeetingType[] = ['video', 'audio', 'in_person', 'hybrid']
const PATTERN_OPTIONS: MeetingPattern[] = ['daily', 'weekly', 'monthly'];

export const MeetingViewForm: FC<Props> = ({ meeting, onSuccess }) => {

    const { currentTeamspaceId } = useTeamspacesStore()
    const { updateMeeting } = useMeetingsStore()
    const { comments, fetchComments } = useCommentsStore()

    useEffect(() => {
        if (currentTeamspaceId) {
            void fetchComments(currentTeamspaceId, 'meetings', meeting.id);
        }
    }, [fetchComments, currentTeamspaceId, meeting]);


    const handleSave = async (patch: Partial<UpdateMeetingDto>) => {
        if (!currentTeamspaceId) return;
        const updated = await updateMeeting(currentTeamspaceId, meeting.id, patch);
        if (updated) onSuccess?.(updated);
    };

    const statusOptions = STATUS_OPTIONS.map((s) => ({
        value: s,
        label: getMeetingStatusConfig(s).label,
    }));

    const typeOptions = TYPE_OPTIONS.map((t) => ({
        value: t,
        label: getMeetingTypeConfig(t).label,
    }))

    const patternOptions = PATTERN_OPTIONS.map((p) => ({
        value: p,
        label: getMeetingPatternConfig(p).label,
    }));

    return (
        <div className="twg-meeting-form">
            <div className="twg-form-section">

                <InlineEditField
                    label="Description"
                    value={meeting.description || ''}
                    className="whitespace-pre-wrap"
                    icon="file-text"
                    type="textarea"
                    onSave={(val) => handleSave({ description: String(val) || undefined })}
                />

                <div className="twg-form-row twg-gap-4">
                    <InlineEditField
                        label="Status"
                        value={meeting.status}
                        displayValue={
                            <span className={`${getMeetingStatusConfig(meeting.status).color} twg-readonly-value`}>
                                {getMeetingStatusConfig(meeting.status).label}
                            </span>
                        }
                        icon="activity"
                        type="select"
                        options={statusOptions}
                        onSave={(val) => handleSave({ status: val as MeetingStatus })}
                    />


                    <InlineEditField
                        label="Type"
                        value={meeting.type}
                        displayValue={
                            <span className={`${getMeetingTypeConfig(meeting.type).color} twg-readonly-value`}>
                                {getMeetingTypeConfig(meeting.type).label}
                            </span>
                        }
                        icon="activity"
                        type="select"
                        options={typeOptions}
                        onSave={(val) => handleSave({ type: val as MeetingType })}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">

                    <InlineEditField
                        label="Start Time"
                        value={toDatetimeLocal(meeting.startTime)}
                        displayValue={formatDate(meeting.startTime)}
                        icon="calendar-check"
                        className="twg-date"
                        type="datetime-local"
                        onSave={(val) => handleSave({ startTime: fromDatetimeLocal(val) })}
                    />
                </div>

                <div className="twg-form-row twg-gap-4">

                    <InlineEditField
                        label="Location"
                        value={meeting.location || ''}
                        icon="map-pin"
                        type="text"
                        onSave={(val) => handleSave({ location: String(val) || undefined })}
                    />

                    <InlineEditField
                        label="Meeting URL"
                        value={meeting.meetingUrl ?? ""}
                        displayValue={
                            meeting.meetingUrl ? (
                                <a
                                    href={meeting.meetingUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="twg-link"
                                >
                                    {meeting.meetingUrl}
                                </a>
                            ) : "—"
                        }
                        icon="link"
                        type="text"
                        onSave={(val) => handleSave({ meetingUrl: String(val) || undefined })}
                    />
                </div>

                <InlineEditField
                    label="Agenda"
                    icon="calendar-range"
                    type="textarea"
                    value={meeting.agenda.join("\n")}
                    displayValue={
                        meeting.agenda.length ? (
                            <ul className="twg-list-disc twg-pl-4">
                                {meeting.agenda.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        ) : "—"
                    }
                    onSave={(val) =>
                        handleSave({
                            agenda: String(val)
                                .split("\n")
                                .map((v) => v.trim())
                                .filter(Boolean),
                        })
                    }
                />

                <div className="twg-form-row twg-gap-4">
                    <EditableField label="Is Recurring" icon="calendar-sync">
                        <input
                            type="checkbox"
                            checked={meeting.isRecurring}
                            onChange={(e) => {
                                const checked = e.target.checked
                                console.log(meeting.recurringPattern)
                                handleSave({
                                    isRecurring: checked,
                                    recurringPattern: checked && meeting.recurringPattern ? meeting.recurringPattern : undefined
                                })
                            }}
                        />
                    </EditableField>

                    {meeting.isRecurring && (
                        <InlineEditField
                            label="Recurring Pattern"
                            icon="clipboard-type"
                            type="select"
                            value={meeting.recurringPattern ?? ""}
                            options={patternOptions}
                            displayValue={
                                meeting.recurringPattern
                                    ? getMeetingPatternConfig(meeting.recurringPattern).label
                                    : "—"
                            }
                            onSave={(val) => {
                                const pattern = String(val).trim()

                                handleSave({
                                    isRecurring: true,
                                    recurringPattern: pattern
                                        ? (pattern as MeetingPattern)
                                        : undefined
                                })
                            }}
                        />
                    )}

                </div>

                <div className="twg-form-row twg-gap-4">

                    <InlineEditField
                        label="Reminder Minutes"
                        value={meeting.reminderMinutes || ''}
                        icon="timer"
                        type="number"
                        onSave={(val) => handleSave({ reminderMinutes: Number(val) || undefined })}
                    />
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
