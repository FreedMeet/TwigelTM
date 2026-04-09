import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import {ApiException} from "../helpers/api.ts";
import {commentsApi, type CommentMeta} from "../api/comments.ts";
import {EntityType} from "@shared/types/enums.ts"
import type {CreateCommentDto, UpdateCommentDto} from '@shared/schemas/comment.schemas.ts';
import type {CommentDto} from "@shared/schemas/response.schemas.ts";

interface CommentsState {
    comments: CommentDto[];
    commentsMap: Record<string, CommentDto>;
    currentComment: CommentDto | null;

    loading: boolean;
    error: string | null;

    fetchComments: (teamspaceId: number, entity: EntityType,
                    entityId: number, meta?: CommentMeta) => Promise<void>;
    createComment: (teamspaceId: number, entity: EntityType,
                    entityId: number, dto: CreateCommentDto, meta?: CommentMeta) => Promise<CommentDto | null>;
    updateComment: (teamspaceId: number, entity: EntityType,
                    entityId: number, commentId: number, dto: UpdateCommentDto, meta?: CommentMeta) => Promise<CommentDto | null>;
    deleteComment: (teamspaceId: number, entity: EntityType,
                    entityId: number, commentId: number, meta?: CommentMeta) => Promise<boolean>;
    clearComments: () => void;
}

export const useCommentsStore = create<CommentsState>()(
    devtools((set) => ({
        comments: [],
        commentsMap: {},
        currentComment: null,

        loading: false,
        error: null,

        fetchComments: async (teamspaceId, entity, entityId, meta) => {
            set({loading: true, error: null});

            try {
                const data = await commentsApi.getAll(teamspaceId, entity, entityId, meta);

                const map = data.reduce<Record<string, CommentDto>>((acc, comment) => {
                    acc[comment.id] = comment;
                    return acc;
                }, {});

                set({comments: data, commentsMap: map, loading: false});
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load comments';
                set({error: errorMessage, loading: false});
            }
        },

        createComment: async (teamspaceId, entity, entityId, dto, meta) => {
            set({loading: true, error: null});

            try {
                const comment = await commentsApi.create(teamspaceId, entity, entityId, dto, meta);

                set(state => ({
                    comments: [...state.comments, comment],
                    commentsMap: {...state.commentsMap, [comment.id]: comment},
                    loading: false,
                }));

                return comment;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to create comment';
                set({error: errorMessage, loading: false});
                return null;
            }
        },

        updateComment: async (teamspaceId, entity, entityId, commentId, dto, meta) => {
            set({loading: true, error: null});

            try {
                const comment = await commentsApi.update(teamspaceId, commentId, entity, entityId, dto, meta);

                set(state => ({
                    comments: state.comments.map(c => c.id === commentId ? comment : c),
                    commentsMap: {...state.commentsMap, [comment.id]: comment},
                    currentComment: state.currentComment?.id === commentId ? comment : state.currentComment,
                    loading: false,
                }));

                return comment;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to update comment';
                set({error: errorMessage, loading: false});
                return null;
            }
        },

        deleteComment: async (teamspaceId, entity, entityId, commentId, meta) => {
            set({loading: true, error: null});

            try {
                await commentsApi.delete(teamspaceId, entity, entityId, commentId, meta);

                set(state => ({
                    comments: state.comments.filter(c => c.id !== commentId),
                    commentsMap: Object.fromEntries(
                        Object.entries(state.commentsMap).filter(([key]) => key !== String(commentId))
                    ),
                    currentComment: state.currentComment?.id === commentId ? null : state.currentComment,
                    loading: false,
                }));

                return true;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to delete comment';
                set({error: errorMessage, loading: false});
                return false;
            }
        },

        clearComments: () => {
            set({comments: [], commentsMap: {}, currentComment: null});
        },
    }))
);
