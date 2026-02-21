import type {ReactNode} from "react";
import {DynamicIcon, type IconName} from "lucide-react/dynamic";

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