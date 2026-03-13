import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { getStatusIcon } from "../../../../utils/utilities.tsx";
import type { Status } from '@shared/types/enums.ts';

interface Props {
    name: string;
    status: Status;
    direction: 'blocks-this' | 'this-blocks';
}

export const DependencyBadge: FC<Props> = ({ name, status, direction }) => {
    const isDone = status === 'done';

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '3px 8px',
            borderRadius: 'var(--twg-radius-sm)',
            background: isDone ? 'var(--twg-green-bg)' : 'var(--twg-bg-tertiary)',
            fontSize: 'var(--twg-font-size-xs)',
            color: 'var(--twg-text-secondary)',
            marginBottom: 2,
        }}>
            <ArrowRight
                size={10}
                style={{
                    color: direction === 'blocks-this' ? '#ef4444' : 'var(--twg-green)',
                    transform: direction === 'blocks-this' ? 'rotate(180deg)' : 'none',
                }}
            />
            {getStatusIcon(status)}
            <span style={{ textDecoration: isDone ? 'line-through' : 'none' }}>
                {name}
            </span>
        </div>
    );
};
