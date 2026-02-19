import {Folder} from "lucide-react";

type Props = {
    type: "loading" | "error" | "empty";
    message?: string;
};

export default function ProjectsEmptyState({type, message}: Props) {
    if (type === "loading") {
        return <div className="twg-empty-state">Loading projects…</div>;
    }

    if (type === "error") {
        return <div className="twg-empty-state text-red-500">{message || "Something went wrong"}</div>;
    }

    return (
        <div className="twg-empty-state flex flex-col items-center justify-center">
            <Folder size={48}/>
            <p>No projects found</p>
        </div>
    );
}