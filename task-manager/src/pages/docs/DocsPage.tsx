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
import type { Doc } from "@shared/types/models.ts";

export const DocsPage = () => {
    const { docs, fetchDocs, clearCurrentDoc, deleteDoc } = useDocsStore();
    const { currentTeamspaceId } = useTeamspacesStore();
    const { viewMode, setViewMode } = useUiStore();
    const { pushAside, replaceAside, closeAside } = useAsideStore();
    const { theme } = useTheme();

    const [statusFilter, setStatusFilter] = useState<DocStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("name");
    const [searchQuery, setSearchQuery] = useState("");

    const [viewingDocId, setViewingDocId] = useState<number | null>(null);
    const [showCreateModal, setShowCreateModal] = useState(false);

    const filteredDocs = useMemo(() => {
        return filterAndSortItems(docs, docConfig, {
            searchQuery,
            docStatus: statusFilter,
            sortBy,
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

    const viewDocEvent = useCallback((doc: Doc) => {
        setShowCreateModal(false);
        setViewingDocId(doc.id);
    }, []);

    useEffect(() => {
        if (!currentTeamspaceId) return;
        void fetchDocs(currentTeamspaceId);
    }, [currentTeamspaceId]);

    useEffect(() => {
        closeAside();
        if (!asideDoc) {
            pushAside("New Doc", <DocNewForm onSuccess={viewDocEvent} />);
        } else {
            pushAside(asideDoc.title, <DocViewForm doc={asideDoc} theme={theme} />);
        }
    }, [currentTeamspaceId]);

    useEffect(() => {
        if (showCreateModal || !asideDoc) {
            replaceAside("New Doc", <DocNewForm onSuccess={viewDocEvent} />);
            return;
        }
        replaceAside(asideDoc.title, <DocViewForm doc={asideDoc} theme={theme} />);
    }, [asideDoc, showCreateModal]);

    useEffect(() => {
        return () => closeAside();
    }, []);

    const deleteDocEvent = useCallback((doc: Doc) => {
        if (!currentTeamspaceId) return;
        void deleteDoc(currentTeamspaceId, doc.id);
    }, [currentTeamspaceId, deleteDoc]);

    const closeHandler = () => {
        setShowCreateModal(false);
        setViewingDocId(null);
        clearCurrentDoc();
    }

    return (
        <div className="twg-docs-manager">
            <Header
                title="Docs"
                filteredCount={filteredDocs.length}
                totalCount={docs.length}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreateClick={() => setShowCreateModal(true)}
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

            {viewMode === 'grid' && (
                <SlidePanel
                    isOpen={showCreateModal || !!viewingDoc}
                    onClose={closeHandler}
                    title={viewingDoc ? viewingDoc.title : "New Doc"}
                >
                    {showCreateModal && (
                        <DocNewForm
                            onClose={closeHandler}
                            onSuccess={closeHandler}
                        />
                    )}
                    {viewingDoc && (
                        <DocViewForm doc={viewingDoc} theme={theme} />
                    )}
                </SlidePanel>
            )}
        </div>
    );
};
