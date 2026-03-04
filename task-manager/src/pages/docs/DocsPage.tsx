import {useDocsStore} from "../../stores/docsStore.ts";
import {useEffect, useState} from "react";
import {DocsList} from "./components/DocsList.tsx";
import type {DocStatus, SortByEnum} from "../../types/enums.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import {DocEditForm} from "./components/DocEditForm.tsx";
import type {Doc} from "../../types/doc.ts";
import {filterAndSortItems} from "../../utils/filterAndSort.ts";
import {docConfig} from "../../lib/filtersConfigs.ts";
import {Filters} from "../../components/Filters.tsx";
import {Header} from "../../components/Header.tsx";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";
import {DocViewForm} from "./components/DocViewForm.tsx";
import {DocNewForm} from "./components/DocNewForm.tsx";
import {useCommentsStore} from "../../stores/commentsStore.ts";
import {useTheme} from "../../contexts/Theme/ThemeContext.tsx";
import {useUiStore} from "../../stores/uiStore.ts";


export const DocsPage = () => {
    const {docs, fetchDocs, clearCurrentDoc, deleteDoc} = useDocsStore();
    const {currentTeamspaceId} = useTeamspacesStore();
    const {comments, fetchComments} = useCommentsStore();

    const { theme } = useTheme();


    useEffect(() => {
        if (currentTeamspaceId)
            void fetchDocs(currentTeamspaceId);
    }, [currentTeamspaceId, fetchDocs]);


    const deleteDocEvent = (doc: Doc) => {
        if (currentTeamspaceId) {
            void deleteDoc(currentTeamspaceId, doc.id)
        }
    }

    const viewDocEvent = (doc: Doc) => {
        if (currentTeamspaceId) {
            void fetchComments(currentTeamspaceId, 'docs', doc.id)
            setViewingDoc(doc)
        }
    }

    const editDoc = (doc: Doc) => {
        setEditingDoc(doc)
    }


    const [statusFilter, setStatusFilter] = useState<DocStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("name");
    const [searchQuery, setSearchQuery] = useState("");
    const {viewMode, setViewMode} = useUiStore();

    const [viewingDoc, setViewingDoc] = useState<Doc | null>(null);
    const [editingDoc, setEditingDoc] = useState<Doc | null>(null);

    const [showCreateModal, setShowCreateModal] = useState(false);

    const filteredDocs = filterAndSortItems(docs, docConfig, {
        searchQuery: searchQuery,
        docStatus: statusFilter,
        sortBy: sortBy,
    });

    const closeHandler = () => {
        setShowCreateModal(false);
        setEditingDoc(null);
        setViewingDoc(null)
        clearCurrentDoc();
    }

    return (
        <div className="twg-docs-manager">
            <Header title="Docs" filteredCount={filteredDocs.length} totalCount={docs.length} viewMode={viewMode}
                    onViewModeChange={setViewMode} onCreateClick={() => setShowCreateModal(true)}/>

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} docStatusFilter={statusFilter}
                     setDocStatusFilter={setStatusFilter} sortBy={sortBy} setSortBy={setSortBy}/>

            <DocsList docs={filteredDocs} viewMode={viewMode} onEditDoc={(doc: Doc) => editDoc(doc)}
                      onViewDoc={(doc: Doc) => viewDocEvent(doc)} onDeleteDoc={(doc: Doc) => deleteDocEvent(doc)}/>

            <SlidePanel
                isOpen={showCreateModal || !!viewingDoc || !!editingDoc}
                onClose={closeHandler}
                title={viewingDoc ? viewingDoc.title : editingDoc ? "Edit Doc" : "New Doc"}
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
                        comments={comments}
                        theme={theme}
                    />
                )}

                {editingDoc && (
                    <DocEditForm
                        doc={editingDoc}
                        onClose={closeHandler}
                        onSuccess={() => setEditingDoc(null)}
                        theme={theme}
                    />
                )}

            </SlidePanel>
        </div>
    );
};