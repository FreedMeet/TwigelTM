import {FileText} from "lucide-react";

type Props = {
    type: "loading" | "error" | "empty"
    message?: string
}

export const TasksEmptyState = ({type, message}: Props) => {
    if (type === "loading") {
        return <div className="twg-empty-state">Loading tasks…</div>
    }

    if (type === "error") {
        return <div className="twg-empty-state text-red-500">{message || "Something went wrong"}</div>
    }

    return (
        <div className="twg-empty-state flex flex-col items-center justify-center">
            <FileText size={48} className="twg-empty-icon"/>
            <p>No tasks found</p>
        </div>
    )
}