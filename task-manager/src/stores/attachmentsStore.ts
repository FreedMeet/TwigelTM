import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Attachment } from "@shared/types/models.ts";
import type { EntityType } from "@shared/types/enums.ts"
import { ApiException } from "../helpers/api.ts";
import { attachmentsApi, type AttachmentMeta } from "../api/attachments.ts";

interface AttachmentsState {
    attachments: Attachment[];
    attachmentsMap: Record<string, Attachment>;

    loading: boolean;
    error: string | null;

    fetchAttachments: (teamspaceId: number, entity: EntityType, entityId: number, meta?: AttachmentMeta) => Promise<void>;
    uploadAttachment: (teamspaceId: number, entity: EntityType, entityId: number, file: File, meta?: AttachmentMeta) => Promise<Attachment | null>;
    deleteAttachment: (teamspaceId: number, entity: EntityType, entityId: number, attachmentId: number, meta?: AttachmentMeta) => Promise<boolean>;
    clearAttachments: () => void;
}

export const useAttachmentsStore = create<AttachmentsState>()(
    devtools((set) => ({
        attachments: [],
        attachmentsMap: {},

        loading: false,
        error: null,

        fetchAttachments: async (teamspaceId, entity, entityId, meta) => {
            set({ loading: true, error: null });

            try {
                const data = await attachmentsApi.getAll(teamspaceId, entity, entityId, meta);

                const map = data.reduce<Record<string, Attachment>>((acc, attachment) => {
                    acc[attachment.id] = attachment;
                    return acc;
                }, {});

                set({ attachments: data, attachmentsMap: map, loading: false });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load attachments';
                set({ error: errorMessage, loading: false });
            }
        },

        uploadAttachment: async (teamspaceId, entity, entityId, file, meta) => {
            set({ loading: true, error: null });

            try {
                const attachment = await attachmentsApi.upload(teamspaceId, entity, entityId, file, meta);

                set(state => ({
                    attachments: [...state.attachments, attachment],
                    attachmentsMap: { ...state.attachmentsMap, [attachment.id]: attachment },
                    loading: false,
                }));

                return attachment;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to upload attachment';
                set({ error: errorMessage, loading: false });
                return null;
            }
        },

        deleteAttachment: async (teamspaceId, entity, entityId, attachmentId, meta) => {
            set({ loading: true, error: null });

            try {
                await attachmentsApi.delete(teamspaceId, entity, entityId, attachmentId, meta);

                set(state => ({
                    attachments: state.attachments.filter(a => a.id !== attachmentId),
                    attachmentsMap: Object.fromEntries(
                        Object.entries(state.attachmentsMap).filter(([key]) => key !== String(attachmentId))
                    ),
                    loading: false,
                }));

                return true;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to delete attachment';
                set({ error: errorMessage, loading: false });
                return false;
            }
        },

        clearAttachments: () => {
            set({ attachments: [], attachmentsMap: {} });
        },
    }))
);
