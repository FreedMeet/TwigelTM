import type { FC } from 'react';
import type { TaskCompact as Task } from "@shared/types/models.ts";
import { getStatusIcon, isOverdue } from "../../../../utils/utilities.tsx";

interface Props {
    task: Task;
    formatDate: (d: Date) => string;
}

export const SubtaskRow: FC<Props> = ({ task, formatDate }) => {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '4px 8px',
            borderRadius: 'var(--twg-radius-md)',
            transition: 'background var(--twg-transition-fast)',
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
