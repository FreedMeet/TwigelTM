import {EditableField} from "../../../components/FieldWrapper.tsx";
import {
    getMeetingPatternConfig,
    getMeetingStatusConfig,
    getMeetingTypeConfig
} from "../../../utils/utilities.tsx";

import type {
    MeetingPattern,
    MeetingStatus,
    MeetingType
} from "../../../types/enums.ts";

import React, {type FC, useState} from "react";

import {useTeamspacesStore} from "../../../stores/teamspacesStore.ts";
import {useMeetingsStore} from "../../../stores/meetingsStore.ts";

import type {Meeting} from "../../../types/meeting.ts";
import type {CreateMeetingDto} from "../../../api/meetings.ts";


type Props = {
    onClose: () => void;
    onSuccess?: (meeting: Meeting) => void;
};


export const MeetingNewForm: FC<Props> = ({onClose, onSuccess}) => {

    const STATUS_OPTIONS: MeetingStatus[] = [
        "scheduled",
        "in_progress",
        "completed",
        "cancelled"
    ];

    const TYPE_OPTIONS: MeetingType[] = [
        "video",
        "audio",
        "in_person",
        "hybrid"
    ];

    const PATTERN_OPTIONS: MeetingPattern[] = [
        "daily",
        "weekly",
        "monthly"
    ];


    const {createMeeting, loading} = useMeetingsStore();
    const {currentTeamspaceId} = useTeamspacesStore();


    const [formData, setFormData] = useState({
        title: "",
        description: "",

        startTime: "",
        endTime: "",

        type: "video" as MeetingType,
        status: "scheduled" as MeetingStatus,

        location: "",
        meetingUrl: "",

        agenda: "",
        notes: "",

        isRecurring: false,
        recurringPattern: undefined as MeetingPattern | undefined,

        reminderMinutes: 0,
        category: "",

        participantsIds: [] as number[],
    });


    const [isRecurring, setIsRecurring] = useState(false);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!currentTeamspaceId) return;


        const dto: CreateMeetingDto = {
            title: formData.title,

            description: formData.description || undefined,

            startTime: formData.startTime
                ? new Date(`${formData.startTime}:00.000Z`)
                : undefined,

            endTime: formData.endTime
                ? new Date(`${formData.endTime}:00.000Z`)
                : undefined,

            type: formData.type,
            status: formData.status,

            location: formData.location || undefined,
            meetingUrl: formData.meetingUrl || undefined,

            agenda: formData.agenda
                ? formData.agenda.split("\n")
                : [],

            notes: formData.notes || undefined,

            isRecurring: formData.isRecurring,

            recurringPattern: formData.isRecurring
                ? formData.recurringPattern
                : undefined,

            reminderMinutes: formData.reminderMinutes,

            category: formData.category || undefined,

            participantsIds: formData.participantsIds,
        };


        const created = await createMeeting(currentTeamspaceId, dto);

        if (created) {
            onSuccess?.(created);
            onClose();
        }
    };


    return (
        <div className="twg-meeting-form">

            <form id="meeting-create-form" onSubmit={handleSubmit}>

                <div className="twg-form-section">

                    {/* Title */}

                    <EditableField label="Meeting Title *" icon="text">
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) =>
                                setFormData(p => ({
                                    ...p,
                                    title: e.target.value
                                }))
                            }
                            className="twg-form-input"
                            required
                        />
                    </EditableField>


                    {/* Description */}

                    <EditableField label="Description" icon="file-text">
                        <textarea
                            value={formData.description}
                            onChange={(e) =>
                                setFormData(p => ({
                                    ...p,
                                    description: e.target.value
                                }))
                            }
                            className="twg-form-textarea"
                            rows={4}
                        />
                    </EditableField>


                    {/* Status / Type */}

                    <div className="twg-form-row twg-gap-4">

                        <EditableField label="Status" icon="activity">
                            <select
                                value={formData.status}
                                className={`twg-form-select ${getMeetingStatusConfig(formData.status).color}`}
                                onChange={(e) =>
                                    setFormData(p => ({
                                        ...p,
                                        status: e.target.value as MeetingStatus
                                    }))
                                }
                            >
                                {STATUS_OPTIONS.map(p => (
                                    <option key={p} value={p}>
                                        {getMeetingStatusConfig(p).label}
                                    </option>
                                ))}
                            </select>
                        </EditableField>


                        <EditableField label="Type" icon="clipboard-type">
                            <select
                                value={formData.type}
                                className={`twg-form-select ${getMeetingTypeConfig(formData.type).color}`}
                                onChange={(e) =>
                                    setFormData(p => ({
                                        ...p,
                                        type: e.target.value as MeetingType
                                    }))
                                }
                            >
                                {TYPE_OPTIONS.map(p => (
                                    <option key={p} value={p}>
                                        {getMeetingTypeConfig(p).label}
                                    </option>
                                ))}
                            </select>
                        </EditableField>

                    </div>


                    {/* Date / Time */}

                    <div className="twg-form-row twg-gap-4">

                        <EditableField label="Start Date" icon="calendar-check">
                            <input
                                type="datetime-local"
                                value={formData.startTime}
                                onChange={(e) =>
                                    setFormData(p => ({
                                        ...p,
                                        startTime: e.target.value
                                    }))
                                }
                                className="twg-form-input"
                            />
                        </EditableField>


                        <EditableField label="End Time" icon="calendar-x">
                            <input
                                type="datetime-local"
                                value={formData.endTime}
                                onChange={(e) =>
                                    setFormData(p => ({
                                        ...p,
                                        endTime: e.target.value
                                    }))
                                }
                                className="twg-form-input"
                            />
                        </EditableField>

                    </div>


                    {/* Location / URL */}

                    <div className="twg-form-row twg-gap-4">

                        <EditableField label="Location" icon="map-pin">
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) =>
                                    setFormData(p => ({
                                        ...p,
                                        location: e.target.value
                                    }))
                                }
                                className="twg-form-input"
                            />
                        </EditableField>


                        <EditableField label="Meeting URL" icon="link">
                            <input
                                type="text"
                                value={formData.meetingUrl}
                                onChange={(e) =>
                                    setFormData(p => ({
                                        ...p,
                                        meetingUrl: e.target.value
                                    }))
                                }
                                className="twg-form-input"
                            />
                        </EditableField>

                    </div>


                    {/* Agenda */}

                    <EditableField label="Agenda" icon="calendar-range">
                        <textarea
                            value={formData.agenda}
                            onChange={(e) =>
                                setFormData(p => ({
                                    ...p,
                                    agenda: e.target.value
                                }))
                            }
                            className="twg-form-textarea"
                            rows={4}
                        />
                    </EditableField>


                    {/* Recurring */}

                    <div className="twg-form-row twg-gap-4">

                        <EditableField label="Is Recurring" icon="calendar-sync">
                            <input
                                type="checkbox"
                                checked={formData.isRecurring}
                                onChange={(e) => {
                                    setFormData(p => ({
                                        ...p,
                                        isRecurring: e.target.checked
                                    }));

                                    setIsRecurring(e.target.checked);
                                }}
                                className="twg-form-checkbox"
                            />
                        </EditableField>


                        {isRecurring && (

                            <EditableField
                                label="Recurring Pattern"
                                icon="clipboard-type"
                            >
                                <select
                                    value={formData.recurringPattern ?? ""}
                                    className={`twg-form-select ${
                                        formData.recurringPattern
                                            ? getMeetingPatternConfig(formData.recurringPattern).color
                                            : ""
                                    }`}
                                    onChange={(e) =>
                                        setFormData(p => ({
                                            ...p,
                                            recurringPattern:
                                                e.target.value as MeetingPattern
                                        }))
                                    }
                                >
                                    <option value="" disabled>
                                        — Select pattern —
                                    </option>

                                    {PATTERN_OPTIONS.map(p => (
                                        <option key={p} value={p}>
                                            {getMeetingPatternConfig(p).label}
                                        </option>
                                    ))}
                                </select>
                            </EditableField>

                        )}

                    </div>


                    {/* Reminder */}

                    <div className="twg-form-row twg-gap-4">

                        <EditableField label="Reminder Minutes" icon="timer">
                            <input
                                type="number"
                                min={0}
                                value={formData.reminderMinutes}
                                onChange={(e) =>
                                    setFormData(p => ({
                                        ...p,
                                        reminderMinutes: Number(e.target.value)
                                    }))
                                }
                                className="twg-form-input"
                            />
                        </EditableField>

                    </div>

                </div>


                {/* Actions */}

                <div className="twg-modal-actions">

                    <button
                        type="button"
                        className="twg-btn twg-btn-secondary"
                        onClick={onClose}
                    >
                        Cancel
                    </button>


                    <button
                        type="submit"
                        form="meeting-create-form"
                        className="twg-btn twg-btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Meeting"}
                    </button>

                </div>

            </form>

        </div>
    );
};