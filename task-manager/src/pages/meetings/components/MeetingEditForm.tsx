import {EditableField} from "../../../components/FieldWrapper.tsx";
import {getMeetingPatternConfig, getMeetingStatusConfig, getMeetingTypeConfig} from "../../../utils/utilities.tsx";
import type {MeetingPattern, MeetingStatus, MeetingType} from "../../../types/enums.ts";
import React, {type FC, useState} from "react";
import {useTeamspacesStore} from "../../../stores/teamspacesStore.ts";
import {useMeetingsStore} from "../../../stores/meetingsStore.ts";
import type {Meeting} from "../../../types/meeting.ts";
import type {UpdateMeetingDto} from "../../../api/meetings.ts";


type Props = {
    meeting: Meeting;
    onClose: () => void;
    onSuccess?: (meeting: Meeting) => void;
}

export const MeetingEditForm: FC<Props> = ({meeting, onClose, onSuccess}) => {
    const STATUS_OPTIONS: MeetingStatus[] = ['scheduled', 'in_progress', 'completed', 'cancelled'];
    const TYPE_OPTIONS: MeetingType[] = ['video', 'audio', 'in_person', 'hybrid'];
    const PATTERN_OPTIONS: MeetingPattern[] = ['daily', 'weekly', 'monthly'];

    const {updateMeeting, loading} = useMeetingsStore();
    const {currentTeamspaceId} = useTeamspacesStore();

    const [formData, setFormData] = useState({
        title: meeting.title || '',
        description: meeting.description || '',
        startTime: meeting.startTime
            ? new Date(meeting.startTime).toISOString().slice(0, 16)
            : '',
        endTime: meeting.endTime
            ? new Date(meeting.endTime).toISOString().slice(0, 16)
            : '',
        type: meeting.type || 'video',
        status: meeting.status || 'scheduled',
        location: meeting.location || '',
        meetingUrl: meeting.meetingUrl || '',
        agenda: meeting.agenda?.join('\n') || '',
        notes: meeting.notes || '',
        isRecurring: meeting.isRecurring || false,
        recurringPattern: meeting.recurringPattern || undefined,
        reminderMinutes: meeting.reminderMinutes ?? 0,
        category: meeting.category || '',
        participantsIds: meeting.participants?.map(a => a.id) ?? [],
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentTeamspaceId) return;

        const dto: UpdateMeetingDto = {
            title: formData.title,
            description: formData.description || undefined,
            startTime: formData.startTime ? new Date(`${formData.startTime}:00.000Z`) : undefined,
            endTime: formData.endTime ? new Date(`${formData.endTime}:00.000Z`) : undefined,
            type: formData.type,
            status: formData.status,
            location: formData.location || undefined,
            meetingUrl: formData.meetingUrl || undefined,
            agenda: formData.agenda ? formData.agenda.split('\n') : [],
            notes: formData.notes || undefined,
            isRecurring: formData.isRecurring,
            recurringPattern: formData.isRecurring ? formData.recurringPattern : undefined,
            reminderMinutes: formData.reminderMinutes,
            category: formData.category || undefined,
            participantsIds: formData.participantsIds,
        };

        const updated = await updateMeeting(currentTeamspaceId, meeting.id, dto);
        if (updated) {
            onSuccess?.(updated);
            onClose();
        }
    };

    const [isRecurring, setIsRecurring] = useState(formData.isRecurring);

    return (
        <div className="twg-meeting-form">
            <form id="meeting-edit-form" onSubmit={handleSubmit}>
                <div className="twg-form-section">

                    <EditableField label="Meeting Title *" icon="text">
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData((p) => ({...p, title: e.target.value}))}
                            className="twg-form-input"
                            required
                        />
                    </EditableField>

                    <EditableField label="Description" icon="file-text">
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData((p) => ({...p, description: e.target.value}))}
                            className="twg-form-textarea"
                            rows={4}
                        />
                    </EditableField>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Status" icon="activity">
                            <select
                                value={formData.status}
                                className={`twg-form-select ${getMeetingStatusConfig(formData.status).color}`}
                                onChange={(e) => setFormData((p) => ({...p, status: e.target.value as MeetingStatus}))}
                            >
                                {STATUS_OPTIONS.map(p => (
                                    <option key={p} value={p}>{getMeetingStatusConfig(p).label}</option>
                                ))}
                            </select>
                        </EditableField>

                        <EditableField label="Type" icon="clipboard-type">
                            <select
                                value={formData.type}
                                className={`twg-form-select ${getMeetingTypeConfig(formData.type).color}`}
                                onChange={(e) => setFormData((p) => ({...p, type: e.target.value as MeetingType}))}
                            >
                                {TYPE_OPTIONS.map(p => (
                                    <option key={p} value={p}>{getMeetingTypeConfig(p).label}</option>
                                ))}
                            </select>
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Start Date" icon="calendar-check">
                            <input
                                type="datetime-local"
                                value={formData.startTime}
                                onChange={(e) => setFormData((p) => ({...p, startTime: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>

                        <EditableField label="End Time" icon="calendar-x">
                            <input
                                type="datetime-local"
                                value={formData.endTime}
                                onChange={(e) => setFormData((p) => ({...p, endTime: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Location" icon="map-pin">
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => setFormData((p) => ({...p, location: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>

                        <EditableField label="Meeting URL" icon="link">
                            <input
                                type="text"
                                value={formData.meetingUrl}
                                onChange={(e) => setFormData((p) => ({...p, meetingUrl: e.target.value}))}
                                className="twg-form-input"
                            />
                        </EditableField>
                    </div>

                    <EditableField label="Agenda" icon="calendar-range">
                        <textarea
                            value={formData.agenda}
                            onChange={(e) => setFormData((p) => ({...p, agenda: e.target.value}))}
                            className="twg-form-textarea"
                            rows={4}
                        />
                    </EditableField>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Is Recurring" icon="calendar-sync">
                            <input
                                type="checkbox"
                                checked={formData.isRecurring}
                                onChange={(e) => {
                                    setFormData((p) => ({
                                        ...p,
                                        isRecurring: e.target.checked
                                    }))
                                    setIsRecurring(e.target.checked)
                                }}
                                className="twg-form-checkbox"
                            />
                        </EditableField>

                        {isRecurring && (
                            <EditableField label="Recurring Pattern" icon="clipboard-type">
                                <select
                                    value={formData.recurringPattern ?? ""}
                                    className={`twg-form-select ${
                                        formData.recurringPattern
                                            ? getMeetingPatternConfig(formData.recurringPattern).color
                                            : ""
                                    }`}
                                    onChange={(e) =>
                                        setFormData((p) => ({
                                            ...p,
                                            recurringPattern: e.target.value as MeetingPattern,
                                        }))
                                    }
                                >
                                    <option value="" disabled>
                                        — Select pattern —
                                    </option>

                                    {PATTERN_OPTIONS.map((p) => (
                                        <option key={p} value={p}>
                                            {getMeetingPatternConfig(p).label}
                                        </option>
                                    ))}
                                </select>
                            </EditableField>
                        )}
                    </div>

                    <div className="twg-form-row twg-gap-4">
                        <EditableField label="Reminder Minutes" icon="timer">
                            <input
                                type="number"
                                min={0}
                                value={formData.reminderMinutes}
                                onChange={(e) => setFormData((p) => ({...p, reminderMinutes: Number(e.target.value)}))}
                                className="twg-form-input"
                                placeholder="0"
                                checked={formData.isRecurring}
                            />
                        </EditableField>
                    </div>


                </div>

                <div className="twg-modal-actions">
                    <button type="button" className="twg-btn twg-btn-primary" onClick={onClose}>
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="meeting-edit-form"
                        className="twg-btn twg-btn-primary"
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </div>
    )
}