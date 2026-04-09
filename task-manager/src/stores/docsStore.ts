import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import {ApiException} from "../helpers/api.ts";
import {docsApi} from "../api/docs.ts";
import type {CreateDocDto, UpdateDocDto} from '@shared/schemas/doc.schemas.ts';
import type {DocCompactDto} from "@shared/schemas/response.schemas.ts";


interface docsState {
    docs: DocCompactDto[];
    docsMap: Record<string, DocCompactDto>;

    currentDoc: DocCompactDto | null;

    loading: boolean;
    error: string | null;

    fetchDocs: (teamspaceId: number) => Promise<void>;
    fetchDocById: (docId: number, teamspaceId: number) => Promise<void>;
    createDoc: (teamspaceId: number, dto: CreateDocDto) => Promise<DocCompactDto | null>;
    updateDoc: (teamspaceId: number, docId: number, dto: UpdateDocDto) => Promise<DocCompactDto | null>;
    deleteDoc: (teamspaceId: number, docId: number) => Promise<boolean>;
    clearCurrentDoc: () => void;
}


export const useDocsStore = create<docsState>()(
    devtools((set, get) => ({
        docs: [],
        docsMap: {},
        currentDoc: null,

        loading: false,
        error: null,

        fetchDocs: async (teamspaceId: number) => {
            set({loading: true, error: null});

            try {
                const data = await docsApi.getAll(teamspaceId);

                const map = data.reduce<Record<string, DocCompactDto>>((acc, doc) => {
                    acc[doc.id] = doc;
                    return acc;
                }, {});

                set({docs: data, docsMap: map, loading: false});

            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load docs';

                set({error: errorMessage, loading: false});
            }
        },

        fetchDocById: async (teamspaceId: number, docId: number) => {
            const {docsMap} = get();

            if (docsMap[docId]) {
                set({currentDoc: docsMap[docId]});
                return;
            }

            set({loading: true, error: null});

            try {
                const doc = await docsApi.getById(teamspaceId, docId);

                set(state => ({
                    currentDoc: doc,
                    docsMap: {
                        ...state.docsMap,
                        [doc.id]: doc,
                    },
                    loading: false,
                }));
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load doc';

                set({error: errorMessage, loading: false});
            }
        },

        createDoc: async (teamspaceId: number, dto: CreateDocDto) => {
            set({loading: true, error: null});

            try {
                const doc = await docsApi.create(teamspaceId, dto);

                set(state => ({
                    docs: [...state.docs, doc],
                    docsMap: {...state.docsMap, [doc.id]: doc},
                    loading: false,
                }));

                return doc;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to create doc';

                set({error: errorMessage, loading: false});
                return null;
            }
        },

        updateDoc: async (teamspaceId: number, docId: number, dto: UpdateDocDto) => {
            set({loading: true, error: null});

            try {
                const doc = await docsApi.update(teamspaceId, docId, dto);

                set(state => ({
                    docs: state.docs.map(d => d.id === docId ? doc : d),
                    docsMap: {...state.docsMap, [doc.id]: doc},
                    currentDoc: state.currentDoc?.id === docId ? doc : state.currentDoc,
                    loading: false,
                }));

                return doc;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to update doc';

                set({error: errorMessage, loading: false});
                return null;
            }
        },

        deleteDoc: async (teamspaceId: number, docId: number) => {
            set({loading: true, error: null});

            try {
                await docsApi.delete(teamspaceId, docId);

                set(state => ({
                    docs: state.docs.filter(d => d.id !== docId),
                    docsMap: Object.fromEntries(
                        Object.entries(state.docsMap).filter(([key]) => key !== String(docId))
                    ),
                    currentDoc: state.currentDoc?.id === docId ? null : state.currentDoc,
                    loading: false,
                }));

                return true;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to delete doc';

                set({error: errorMessage, loading: false});
                return false;
            }
        },

        clearCurrentDoc: () => {
            set({currentDoc: null});
        },
    }))
);
