import { useDocsStore } from "../../stores/docsStore.ts";
import { useEffect, useMemo, useState, useCallback } from "react";
import { DocsList } from "./components/DocsList.tsx";
import type { SortByEnum } from "../../types/enums.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import { filterAndSortItems } from "../../utils/filterAndSort.ts";
import { docConfig } from "../../lib/filtersConfigs.ts";
import { Filters } from "../../components/Filters.tsx";
import { Header } from "../../components/Header.tsx";
import { useTeamspacesStore } from "../../stores/teamspacesStore.ts";
import { DocViewForm } from "./components/DocViewForm.tsx";
import { DocNewForm } from "./components/DocNewForm.tsx";
import { useTheme } from "../../contexts/Theme/ThemeContext.tsx";
import { useUiStore } from "../../stores/uiStore.ts";
import { useAsideStore } from "../../stores/asideStore.ts";
import type { DocStatus } from "@shared/types/enums.ts";
import type { DocWithDetails as Doc } from "@shared/types/models.ts";

export const DocsPage = () => {
    const { docs, fetchDocs, deleteDoc } = useDocsStore();
    const { currentTeamspaceId } = useTeamspacesStore();
    const { viewMode, setViewMode } = useUiStore();
    const { pushAside, replaceRoot, closeAside, isDeep } = useAsideStore();
    const { theme } = useTheme();

    const [statusFilter, setStatusFilter] = useState<DocStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("name");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredDocs = useMemo(() => {
        return filterAndSortItems(docs, docConfig, {
            searchQuery,
            docStatus: statusFilter,
            sortBy,
        });
    }, [docs, searchQuery, statusFilter, sortBy]);

    const asideDoc = useMemo(
        () => filteredDocs[0] ?? null,
        [filteredDocs]
    );

    const viewDocEvent = useCallback((doc: Doc) => {
        if (viewMode === "list") {
            replaceRoot(doc.title, <DocViewForm doc={doc} theme={theme} />);
        } else {
            pushAside(doc.title, <DocViewForm doc={doc} theme={theme} />);
        }
    }, [viewMode, replaceRoot, pushAside, theme]);

    const handleCreateClick = useCallback(() => {
        if (viewMode === "list") {
            replaceRoot("New Doc", <DocNewForm onSuccess={viewDocEvent} />);
        } else {
            pushAside("New Doc", <DocNewForm onSuccess={viewDocEvent} />);
        }
    }, [viewMode, replaceRoot, pushAside, viewDocEvent]);

    useEffect(() => {
        if (!currentTeamspaceId) return;
        void fetchDocs(currentTeamspaceId);
    }, [currentTeamspaceId, fetchDocs]);

    useEffect(() => {
        if (viewMode !== "list") {
            return;
        }
        if (isDeep) return;

        if (asideDoc) {
            replaceRoot(asideDoc.title, <DocViewForm doc={asideDoc} theme={theme} />);
        } else {
            replaceRoot("New Doc", <DocNewForm onSuccess={viewDocEvent} />);
        }
    }, [viewMode, isDeep, asideDoc, currentTeamspaceId, theme, replaceRoot, viewDocEvent]);

    useEffect(() => {
        return () => {
            if (viewMode === "list") closeAside();
        };
    }, [closeAside, viewMode]);

    const deleteDocEvent = useCallback((doc: Doc) => {
        if (!currentTeamspaceId) return;
        void deleteDoc(currentTeamspaceId, doc.id);
    }, [currentTeamspaceId, deleteDoc]);

    return (
        <div className="twg-docs-manager">
            <Header
                title="Docs"
                filteredCount={filteredDocs.length}
                totalCount={docs.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={handleCreateClick}
            />

            <Filters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                docStatusFilter={statusFilter}
                setDocStatusFilter={setStatusFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
            />

            <DocsList
                docs={filteredDocs}
                viewMode={viewMode}
                onViewDoc={viewDocEvent}
                onDeleteDoc={deleteDocEvent}
            />

            {viewMode === "grid" && <SlidePanel />}
        </div>
    );
};
