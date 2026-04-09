import {type ReactNode, useEffect, useRef, useState} from "react";
import {
    handleKeyDown as mdHandleKeyDown,
    shortcuts,
    TextAreaCommandOrchestrator,
    getCommands,
} from '@uiw/react-md-editor';
import {type IconName} from "lucide-react/dynamic";
import {FieldWrapper} from "./FieldWrapper";
import {Edit2} from "lucide-react";

interface MDEditorFieldProps {
    label: string;
    value: string;
    icon?: IconName;
    className?: string;
    displayValue?: ReactNode;
    onSave: (value: string) => void;
}

export const MDEditorField = ({
                                  label,
                                  value,
                                  icon,
                                  className = "",
                                  displayValue,
                                  onSave,
                              }: MDEditorFieldProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [draftValue, setDraftValue] = useState('');
    const originalValue = useRef(value);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const orchestratorRef = useRef<TextAreaCommandOrchestrator | null>(null);

    useEffect(() => {
        if (isEditing && textareaRef.current) {
            orchestratorRef.current = new TextAreaCommandOrchestrator(textareaRef.current);
        }
    }, [isEditing]);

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

    const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Escape') {
            handleCancel();
            return;
        }

        mdHandleKeyDown(e.nativeEvent, 2, false);
        if (orchestratorRef.current) {
            shortcuts(e.nativeEvent, getCommands(), orchestratorRef.current);
        }
    };

    return (
        <FieldWrapper label={label} icon={icon}>
            {isEditing ? (
                <textarea
                    rows={30}
                    ref={textareaRef}
                    autoFocus
                    className={`twg-form-input ${className}`}
                    value={draftValue}
                    onChange={(e) => setDraftValue(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={onKeyDown}
                />
            ) : (
                <div style={{position: "relative"}}
                     className={`twg-readonly-value twg-flex twg-gap-2 items-center group ${className}`}>
                    <span>{displayValue ?? value ?? '—'}</span>
                    <Edit2
                        style={{position: "absolute", top: "-24px", right: "15px"}}
                        size={14}
                        className="cursor-pointer opacity-25 group-hover:opacity-50 hover:!opacity-100 transition-opacity text-gray-400"
                        onClick={handleEdit}
                    />
                </div>
            )}
        </FieldWrapper>
    );
};
