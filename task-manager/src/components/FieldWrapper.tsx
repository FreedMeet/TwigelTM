import type {ReactNode} from "react";

interface FieldWrapperProps {
    label: string;
    children: ReactNode;
    className?: string;
}

export const FieldWrapper = ({label, children, className = ""}: FieldWrapperProps) => (
    <div className={`twg-form-field ${className}`}>
        <label className="twg-form-label">{label}</label>
        {children}
    </div>
);



interface ReadOnlyFieldProps {
    label: string;
    value: ReactNode;
    className?: string;
}

export const ReadOnlyField = ({label, value, className = ""}: ReadOnlyFieldProps) => (
    <FieldWrapper label={label}>
        <div className={`twg-readonly-value ${className}`}>{value || '—'}</div>
    </FieldWrapper>
);



interface EditableFieldProps {
    label: string;
    children: ReactNode;
}

export const EditableField = ({label, children}: EditableFieldProps) => (
    <FieldWrapper label={label}>{children}</FieldWrapper>
);