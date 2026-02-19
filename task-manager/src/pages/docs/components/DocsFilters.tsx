import {Search} from "lucide-react";
import DocsViewToggle from "./DocsViewToggle";
import type {typeFilterEnum, SortByEnum, ViewModeEnum, DocStatus} from "../../../types/enums";


interface Props {
    searchQuery: string;
    onSearchChange: (v: string) => void;
    typeFilter: typeFilterEnum;
    onTypeChange: (v: typeFilterEnum) => void;
    statusFilter: DocStatus;
    onStatusChange: (v: DocStatus) => void;
    categoryFilter: string;
    onCategoryChange: (v: string) => void;
    categories: string[];
    sortBy: SortByEnum;
    onSortChange: (v: SortByEnum) => void;
    viewMode: ViewModeEnum;
    onViewModeChange: (v: ViewModeEnum) => void;
}

export default function DocsFilters({
                                        searchQuery,
                                        onSearchChange,
                                        typeFilter,
                                        onTypeChange,
                                        statusFilter,
                                        onStatusChange,
                                        categoryFilter,
                                        onCategoryChange,
                                        categories,
                                        sortBy,
                                        onSortChange,
                                        viewMode,
                                        onViewModeChange,
                                    }: Props) {
    return (
        <div className="twg-docs-filters">
            <div className="twg-search-wrapper">
                <Search size={16} className="twg-search-icon"/>
                <input
                    type="text"
                    placeholder="Search for documents..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="twg-search-input"
                />
            </div>

            <div className="twg-filter-group">
                <select
                    value={typeFilter}
                    onChange={(e) => onTypeChange(e.target.value as typeFilterEnum)}
                    className="twg-filter-select"
                >
                    <option value="all">all</option>
                    <option value="page">page</option>
                    <option value="document">document</option>
                    <option value="note">note</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => onStatusChange(e.target.value as DocStatus)}
                    className="twg-filter-select"
                >
                    <option value="all">all</option>
                    <option value="draft">draft</option>
                    <option value="published">published</option>
                    <option value="archived">archived</option>
                </select>

                <select
                    value={categoryFilter}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="twg-filter-select"
                >
                    <option value="all">All category</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

                <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value as SortByEnum)}
                    className="twg-filter-select"
                >
                    <option value="updatedAt">By update date</option>
                    <option value="createdAt">By creation date</option>
                    <option value="title">By name</option>
                    <option value="views">By views</option>
                </select>
            </div>

            <DocsViewToggle viewMode={viewMode} onChange={onViewModeChange}/>
        </div>
    );
}