import {type ReactNode, useRef, useState} from "react";
import {DynamicIcon, type IconName} from "lucide-react/dynamic";
import {Edit2} from "lucide-react";

interface FieldWrapperProps {
    label: string;
    children: ReactNode;
    className?: string;
    icon?: IconName;
}

export const FieldWrapper = ({label, children, className = "", icon}: FieldWrapperProps) => (
    <div className={`twg-form-field ${className}`}>
        <label className="twg-form-label">
            {icon && <DynamicIcon name={icon} color="#37352f" size={16}/>}
            {label}
        </label>
        {children}
    </div>
);


type FieldType = "text" | "number" | "textarea" | "select" | "date" | "datetime-local";

interface SelectOption {
    value: string;
    label: string;
}

interface InlineEditFieldProps {
    label: string;
    value: string | number;
    icon?: IconName;
    className?: string;
    type?: FieldType;
    options?: SelectOption[];
    displayValue?: ReactNode;
    editAbsolute?: boolean;
    onSave: (value: string | number) => void;
}

export const InlineEditField = ({
                                    label,
                                    value,
                                    icon,
                                    className = "",
                                    type = "text",
                                    options = [],
                                    displayValue,
                                    editAbsolute,
                                    onSave,
                                }: InlineEditFieldProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [draftValue, setDraftValue] = useState<string | number>('');
    const originalValue = useRef(value);

    const handleEdit = () => {
        originalValue.current = value;
        setDraftValue(value);
        setIsEditing(true);
    };

    const handleSave = () => {
        setIsEditing(false);
        if (draftValue !== originalValue.current) {
            onSave(draftValue);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && type !== 'textarea') {
            e.currentTarget.blur();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    const sharedInputProps = {
        autoFocus: true,
        className: `twg-form-input ${className}`,
    };

    const renderEditControl = () => {
        switch (type) {
            case "select":
                return (
                    <select
                        value={String(draftValue)}
                        onChange={(e) => {
                            setIsEditing(false);
                            onSave(e.target.value);
                        }}
                        onBlur={handleCancel}
                        autoFocus
                        className={`twg-form-input ${className}`}
                    >
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                );

            case "datetime-local":
            case "date":
                return (
                    <input
                        {...sharedInputProps}
                        type={type}
                        value={String(draftValue)}
                        onChange={(e) => {
                            setIsEditing(false);
                            onSave(e.target.value);
                        }}
                        onBlur={handleCancel}
                    />
                );

            case "number":
                return (
                    <input
                        {...sharedInputProps}
                        type="number"
                        value={Number(draftValue)}
                        onChange={(e) => setDraftValue(e.target.valueAsNumber)}
                        onBlur={handleSave}
                        onKeyDown={handleKeyDown}
                    />
                );

            case "textarea":
                return (
                    <textarea
                        autoFocus
                        rows={10}
                        className={`twg-form-input ${className}`}
                        value={String(draftValue)}
                        onChange={(e) => setDraftValue(e.target.value)}
                        onBlur={handleSave}
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') handleCancel();
                        }}
                    />
                );

            default:
                return (
                    <input
                        {...sharedInputProps}
                        type="text"
                        value={String(draftValue)}
                        onChange={(e) => setDraftValue(e.target.value)}
                        onBlur={handleSave}
                        onKeyDown={handleKeyDown}
                    />
                );
        }
    };

    return (
        <FieldWrapper label={label} icon={icon}>
            {isEditing ? (
                renderEditControl()
            ) : (
                <div className={`twg-readonly-value twg-flex twg-gap-2 items-center group ${className}`}>
                    <span>{displayValue ?? value ?? '—'}</span>
                    <Edit2
                        size={14}
                        className={`cursor-pointer opacity-25 group-hover:opacity-50 hover:!opacity-100 transition-opacity text-gray-400${editAbsolute ? ' twg-absolute-icon' : ''}`}
                        onClick={handleEdit}
                    />
                </div>
            )}
        </FieldWrapper>
    );
};


interface ReadOnlyFieldProps {
    label: string;
    value: ReactNode;
    className?: string;
    icon?: IconName;
}

export const ReadOnlyField = ({label, value, className = "", icon}: ReadOnlyFieldProps) => (
    <FieldWrapper label={label} icon={icon}>
        <div className={`twg-readonly-value ${className}`}>{value || '—'}</div>
    </FieldWrapper>
);


interface EditableFieldProps {
    label: string;
    children: ReactNode;
    icon?: IconName;
}

export const EditableField = ({label, children, icon}: EditableFieldProps) => (
    <FieldWrapper label={label} icon={icon}>{children}</FieldWrapper>
);
