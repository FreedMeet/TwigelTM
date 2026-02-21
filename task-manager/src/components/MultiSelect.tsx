import type {FC} from "react";

interface MultiSelectProps {
    options: { id: number; label: string }[]
    selected: number[]
    onChange: (ids: number[]) => void
}

export const MultiSelect: FC<MultiSelectProps> = ({options, selected, onChange}) => {
    const toggle = (id: number) => {
        onChange(
            selected.includes(id)
                ? selected.filter(s => s !== id)
                : [...selected, id]
        )
    }

    return (
        <div className="twg-multiselect">
            {options.map(o => (
                <label key={o.id} className="twg-multiselect-option">
                    <input
                        type="checkbox"
                        checked={selected.includes(o.id)}
                        onChange={() => toggle(o.id)}
                        className="twg-multiselect-checkbox"
                    />
                    {o.label}
                </label>
            ))}
        </div>
    )
}