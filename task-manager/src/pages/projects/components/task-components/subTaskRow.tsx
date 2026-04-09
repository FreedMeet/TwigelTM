import type { FC } from 'react';
import { getStatusIcon, isOverdue } from "../../../../utils/utilities.tsx";
import type { TaskCompactDto } from "@shared/schemas/response.schemas.ts";

interface Props {
    task: TaskCompactDto;
    formatDate: (d: Date | string) => string;
}

export const SubtaskRow: FC<Props> = ({ task, formatDate }) => {
    return (
        <div className="twg-subtask-row" style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '4px 8px',
            borderRadius: 'var(--twg-radius-md)',
        }}>
            {getStatusIcon(task.status)}

            <span style={{
                fontSize: 'var(--twg-font-size-sm)',
                color: task.status === 'done' ? 'var(--twg-text-tertiary)' : 'var(--twg-text)',
                textDecoration: task.status === 'done' ? 'line-through' : 'none',
                flex: 1,
            }}>
                {task.name}
            </span>

            {task.dueDate && (
                <span style={{
                    fontSize: 'var(--twg-font-size-xs)',
                    color: isOverdue(task.dueDate) ? '#dc2626' : 'var(--twg-text-secondary)',
                }}>
                    {formatDate(task.dueDate)}
                </span>
            )}
        </div>
    );
};