import {useDocsStore} from "../../stores/docsStore.ts";
import {useEffect, useState} from "react";
import {DocsList} from "./components/DocsList.tsx";
import type {DocStatus, SortByEnum, ViewModeEnum} from "../../types/enums.ts";
import SlidePanel from "../../layouts/SlidePanel.tsx";
import {DocViewer} from "./components/DocViewer.tsx";
import type {Doc} from "../../types/doc.ts";
import {filterAndSortItems} from "../../utils/filterAndSort.ts";
import {docConfig} from "../../lib/filtersConfigs.ts";
import {Filters} from "../../components/Filters.tsx";
import {Header} from "../../components/Header.tsx";
import {useTeamspacesStore} from "../../stores/teamspacesStore.ts";


export const DocsPage = () => {
    const {docs, fetchDocs} = useDocsStore();
    const {currentTeamspaceId} = useTeamspacesStore();

    const [statusFilter, setStatusFilter] = useState<DocStatus | "all">("all");
    const [sortBy, setSortBy] = useState<SortByEnum>("name");
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState<ViewModeEnum>("grid");
    const [viewingDoc, setViewingDoc] = useState<Doc | null>(null);
    const [isEdit, setIsEdit] = useState(false);


    const filteredDocs = filterAndSortItems(docs, docConfig, {
        searchQuery: searchQuery,
        docStatus: statusFilter,
        sortBy: sortBy,
    });


    const incrementViews = (docId: number) => {
        console.log(docId)
    };

    const editDoc = (doc: Doc) => {
        setViewingDoc(doc)
        setIsEdit(true)
    }

    const viewDoc = (doc: Doc) => {
        setViewingDoc(doc)
        setIsEdit(false)
    }


    useEffect(() => {
        if (currentTeamspaceId)
            void fetchDocs(currentTeamspaceId);
    }, [currentTeamspaceId, fetchDocs]);

    return (
        <div className="twg-docs-manager">
            <Header title="Docs" filteredCount={filteredDocs.length} totalCount={docs.length} viewMode={viewMode}
                    onViewModeChange={setViewMode} onCreateClick={function (): void {
                throw new Error("Function not implemented.");
            }}/>

            <Filters searchQuery={searchQuery} setSearchQuery={setSearchQuery} docStatusFilter={statusFilter}
                     setDocStatusFilter={setStatusFilter} sortBy={sortBy} setSortBy={setSortBy}/>

            <DocsList docs={filteredDocs} viewMode={viewMode} onEditDoc={(doc: Doc) => editDoc(doc)}
                      onViewDoc={(doc: Doc) => viewDoc(doc)}/>

            <SlidePanel
                isOpen={!!viewingDoc}
                onClose={() => setViewingDoc(null)}
                title=""
                width="xl"
            >
                {viewingDoc && (
                    <DocViewer
                        doc={viewingDoc}
                        onIncrementViews={() => incrementViews(viewingDoc.id)}
                        isEdit={isEdit}
                    />
                )}
            </SlidePanel>
        </div>
    );
};