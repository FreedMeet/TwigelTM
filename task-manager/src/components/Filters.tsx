import {Search} from "lucide-react";
import type {SortByEnum} from "../types/enums.ts";
import type {DocStatus, MeetingStatus, Status, Priority} from "@shared/types/enums.ts"
import type {FC} from "react";


type FiltersProps = {
    searchQuery: string;
    setSearchQuery: (query: string) => void;

    docStatusFilter?: DocStatus | "all";
    setDocStatusFilter?: (filter: DocStatus | "all") => void;

    meetingsFilter?: MeetingStatus | "all";
    setMeetingsFilter?: (filter: MeetingStatus | "all") => void;

    statusFilter?: Status | "all";
    setStatusFilter?: (filter: Status | "all") => void;

    priorityFilter?: Priority | "all";
    setPriorityFilter?: (filter: Priority | "all") => void;

    sortBy: SortByEnum;
    setSortBy: (sortBy: SortByEnum) => void;
}

export const Filters: FC<FiltersProps> = ({
                                              searchQuery,
                                              setSearchQuery,
                                              statusFilter,
                                              setStatusFilter,
                                              docStatusFilter,
                                              setDocStatusFilter,
                                              meetingsFilter,
                                              setMeetingsFilter,
                                              priorityFilter,
                                              setPriorityFilter,
                                              sortBy,
                                              setSortBy
                                          }) => {

    return (
        <div className="twg-project-filters">
            <div className="twg-search-wrapper">
                <Search size={16} className="twg-search-icon"/>
                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="twg-search-input"
                />
            </div>


            {statusFilter && setStatusFilter &&
                <select className="twg-filter-select"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as Status | "all")}
                >
                    <option value="all">All Status</option>
                    <option value="not_started">Not Started</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="on_hold">On Hold</option>
                </select>
            }

            {priorityFilter && setPriorityFilter &&
                <select className="twg-filter-select"
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value as Priority | "all")}
                >
                    <option value="all">All Priority</option>
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
            }

            {meetingsFilter && setMeetingsFilter &&
                <select className="twg-filter-select"
                        value={meetingsFilter}
                        onChange={(e) => setMeetingsFilter(e.target.value as MeetingStatus | "all")}
                >
                    <option value="all">All Status</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            }

            {docStatusFilter && setDocStatusFilter &&
                <select className="twg-filter-select"
                        value={priorityFilter}
                        onChange={(e) => setDocStatusFilter(e.target.value as DocStatus | "all")}
                >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                </select>
            }

            <select className="twg-filter-select"
                    value={sortBy}
                    onChange={(e) =>
                        setSortBy(e.target.value as SortByEnum)
                    }
            >
                <option value="createdAt">Created date</option>
                <option value="updatedAt">Last updated</option>
                <option value="dueDate">Due date</option>
                <option value="title">Title</option>
                <option value="priority">Priority</option>
            </select>
        </div>
    )
}
