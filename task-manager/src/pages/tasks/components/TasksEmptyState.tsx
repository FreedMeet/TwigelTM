import type {FC} from "react";
import type {Task} from "../../../types/task.ts";
import {FileText} from "lucide-react";

type EmptyStateProps = {
    loading: boolean;
    error: string | null;
    filteredTasks: Task[]
}

export const TasksEmptyState: FC<EmptyStateProps> = ({loading, error, filteredTasks}) => {
    return (
        <>
            {loading && <div className="twg-empty-state">Loading tasks…</div>}
            {error && <div className="twg-empty-state text-red-500">{error}</div>}

            {!loading && !error && filteredTasks.length === 0 && (
                <div className="twg-empty-state flex flex-col items-center justify-center">
                    <FileText size={48} className="twg-empty-icon"/>
                    <p>No tasks found</p>
                </div>
            )}
        </>
    );
};