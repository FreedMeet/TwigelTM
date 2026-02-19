import {apiFetch} from '../helpers/api'
import type {Doc} from "../types/doc.ts";

export const docsApi = {

    getAll(teamspaceId: number): Promise<Doc[]> {
        return apiFetch<Doc[]>(
            `/teamspaces/${teamspaceId}/docs`,
            {requiresAuth: true}
        )
    },

    getById(
        teamspaceId: number,
        docId: number
    ): Promise<Doc> {
        return apiFetch<Doc>(
            `/teamspaces/${teamspaceId}/docs/${docId}`,
            {requiresAuth: true}
        )
    },

}
