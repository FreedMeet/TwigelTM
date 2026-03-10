import type { DocStatus, MeetingStatus, Priority, Status } from "@shared/types/enums.ts";
import type { SortByEnum } from "../types/enums.ts";

type FilterOptions = {
    searchQuery?: string;
    sortBy?: SortByEnum | 'role';

    status?: Status | "all";
    docStatus?: DocStatus | "all";
    meetingStatus?: MeetingStatus | "all";
    priority?: Priority | "all";

    [key: string]: unknown;
};

type SearchFieldsGetter<T> = (item: T) => string[];

type FilterPredicate<T> = (item: T, filters: FilterOptions) => boolean;

type SortComparator<T> = (a: T, b: T) => number;

export interface FilterSortConfig<T> {
    searchFields: SearchFieldsGetter<T>;

    filter?: FilterPredicate<T>;

    getSortComparator?: (sortBy: string) => SortComparator<T> | null;
}

export function filterAndSortItems<T>(
    items: T[],
    config: FilterSortConfig<T>,
    options: FilterOptions = {}
): T[] {
    let result = [...items];

    // ── Поиск ───────────────────────────────────────────────
    if (options.searchQuery && options.searchQuery.trim()) {
        const query = options.searchQuery.toLowerCase().trim();
        result = result.filter((item) => {
            const fields = config.searchFields(item);
            return fields.some((text) => text.toLowerCase().includes(query));
        });
    }

    // ── Фильтры (status, priority, category и т.д.) ────────
    if (config.filter) {
        result = result.filter((item) => config.filter!(item, options));
    }

    // ── Сортировка ──────────────────────────────────────────
    if (options.sortBy && config.getSortComparator) {
        const comparator = config.getSortComparator(options.sortBy);
        if (comparator) {
            result.sort(comparator);
        }
    }

    return result;
}
