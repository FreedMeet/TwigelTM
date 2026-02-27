import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Comment } from "../types/comment.ts";
import { ApiException } from "../helpers/api.ts";
import { type CreateCommentDto, type UpdateCommentDto, commentsApi, type EntityType } from "../api/comments.ts";

interface CommentsState {
    comments: Comment[];
    commentsMap: Record<string, Comment>;
    currentComment: Comment | null;

    loading: boolean;
    error: string | null;

    fetchComments: (teamspaceId: number, entity: EntityType, entityId: number) => Promise<void>;
    createComment: (teamspaceId: number, entity: EntityType, entityId: number, dto: CreateCommentDto) => Promise<Comment | null>;
    updateComment: (teamspaceId: number, entity: EntityType, entityId: number, commentId: number, dto: UpdateCommentDto) => Promise<Comment | null>;
    deleteComment: (teamspaceId: number, entity: EntityType, entityId: number, commentId: number) => Promise<boolean>;
    clearComments: () => void;
}

export const useCommentsStore = create<CommentsState>()(
    devtools((set) => ({
        comments: [],
        commentsMap: {},
        currentComment: null,

        loading: false,
        error: null,

        fetchComments: async (teamspaceId, entity, entityId) => {
            set({ loading: true, error: null });

            try {
                const data = await commentsApi.getAll(teamspaceId, entity, entityId);

                const map = data.reduce<Record<string, Comment>>((acc, comment) => {
                    acc[comment.id] = comment;
                    return acc;
                }, {});

                set({ comments: data, commentsMap: map, loading: false });
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to load comments';
                set({ error: errorMessage, loading: false });
            }
        },

        createComment: async (teamspaceId, entity, entityId, dto) => {
            set({ loading: true, error: null });

            try {
                const comment = await commentsApi.create(teamspaceId, entity, entityId, dto);

                set(state => ({
                    comments: [...state.comments, comment],
                    commentsMap: { ...state.commentsMap, [comment.id]: comment },
                    loading: false,
                }));

                return comment;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to create comment';
                set({ error: errorMessage, loading: false });
                return null;
            }
        },

        updateComment: async (teamspaceId, entity, entityId, commentId, dto) => {
            set({ loading: true, error: null });

            try {
                const comment = await commentsApi.update(teamspaceId, commentId, entity, entityId, dto);

                set(state => ({
                    comments: state.comments.map(c => c.id === commentId ? comment : c),
                    commentsMap: { ...state.commentsMap, [comment.id]: comment },
                    currentComment: state.currentComment?.id === commentId ? comment : state.currentComment,
                    loading: false,
                }));

                return comment;
            } catch (err) {
                const errorMessage = err instanceof ApiException
                    ? err.message
                    : 'Failed to update comment';
                set({ error: errorMessage, loading: false });
                return null;
            }
        },

        deleteComment: async (teamspaceId, entity, entityId, commentId) => {
            set({ loading: true, error: null });

            try {
                await commentsApi.delete(teamspaceId, entity, entityId, commentId);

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
                set({ error: errorMessage, loading: false });
                return false;
            }
        },

        clearComments: () => {
            set({ comments: [], commentsMap: {}, currentComment: null });
        },
    }))
);