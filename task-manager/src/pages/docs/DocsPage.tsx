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
import type { DocStatus } from "@shared/types/enums.ts";
import type { DocWithDetails as Doc } from "@shared/types/models.ts";


export const DocsPage = () => {
    const { docs, fetchDocs, clearCurrentDoc, deleteDoc } = useDocsStore();
    const { currentTeamspaceId } = useTeamspacesStore();

    const [statusFilter, setStatusFilter] = useState<DocStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("name");
    const [searchQuery, setSearchQuery] = useState("");
    const { viewMode, setViewMode, openAside } = useUiStore();

    const [viewingDocId, setViewingDocId] = useState<number | null>(null);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const { theme } = useTheme();

    const filteredDocs = useMemo(() => {
        return filterAndSortItems(docs, docConfig, {
            searchQuery: searchQuery,
            docStatus: statusFilter,
            sortBy: sortBy,
        })
    }, [docs, searchQuery, statusFilter, sortBy])

    const viewingDoc = useMemo(
        () => docs.find(d => d.id === viewingDocId) ?? null,
        [docs, viewingDocId]
    );

    const asideDoc = useMemo(
        () => viewingDoc ?? filteredDocs[0] ?? null,
        [viewingDoc, filteredDocs]
    );

    const viewDocEvent = useCallback((docs: Doc) => {
        if (showCreateModal) {
            setShowCreateModal(false);
        }
        setViewingDocId(docs.id)
    }, [showCreateModal, setViewingDocId]);

    useEffect(() => {
        if (showCreateModal) {
            openAside("New Doc", <DocNewForm theme={theme} onSuccess={viewDocEvent} />);
            return;
        }
        if (!asideDoc) return;
        openAside(asideDoc.title, <DocViewForm doc={asideDoc} theme={theme} />);
    }, [asideDoc, openAside, showCreateModal, viewDocEvent]);

    const deleteDocEvent = (doc: Doc) => {
        if (currentTeamspaceId) {
            void deleteDoc(currentTeamspaceId, doc.id)
        }
    }

    useEffect(() => {
        if (currentTeamspaceId)
            void fetchDocs(currentTeamspaceId);
    }, [currentTeamspaceId, fetchDocs]);

    const closeHandler = () => {
        setShowCreateModal(false);
        setViewingDocId(null)
        clearCurrentDoc();
    }

    return (
        <div className="twg-docs-manager">
            <Header title="Docs" filteredCount={filteredDocs.length} totalCount={docs.length} viewMode={viewMode}
                onViewModeChange={setViewMode} onCreateClick={() => setShowCreateModal(true)} />

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} docStatusFilter={statusFilter}
                setDocStatusFilter={setStatusFilter} sortBy={sortBy} setSortBy={setSortBy} />

            <DocsList docs={filteredDocs} viewMode={viewMode}
                onViewDoc={(doc: Doc) => viewDocEvent(doc)} onDeleteDoc={(doc: Doc) => deleteDocEvent(doc)} />

            {viewMode === 'grid' && (
                <SlidePanel
                    isOpen={showCreateModal || !!viewingDoc}
                    onClose={closeHandler}
                    title={viewingDoc ? viewingDoc.title : "New Doc"}
                    width="xl"
                >

                    {showCreateModal && (
                        <DocNewForm
                            onClose={closeHandler}
                            onSuccess={closeHandler}
                            theme={theme}
                        />
                    )}

                    {viewingDoc && (
                        <DocViewForm
                            doc={viewingDoc}
                            theme={theme}
                        />
                    )}

                </SlidePanel>
            )}
        </div>
    );
};
