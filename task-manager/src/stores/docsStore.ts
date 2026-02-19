import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import type {Doc} from "../types/doc.ts";
import {ApiException} from "../helpers/api.ts";
import {docsApi} from "../api/docs.ts";


interface docsState {
    docs: Doc[];
    docsMap: Record<string, Doc>;

    currentDoc: Doc | null;

    loading: boolean;
    error: string | null;

    fetchDocs: (teamspaceId: number) => Promise<void>;
    fetchDocById: (docId: number, teamspaceId: number) => Promise<void>;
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

                const map = data.reduce<Record<string, Doc>>((acc, doc) => {
                    acc[doc.id] = doc;
                    return acc;
                }, {});

                set({
                    docs: data,
                    docsMap: map,
                    loading: false,
                });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load docs';

                set({
                    error: errorMessage,
                    loading: false,
                });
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

                set({
                    error: errorMessage,
                    loading: false,
                });
            }
        },

        clearCurrentDoc: () => {
            set({currentDoc: null});
        },
    }))
);
