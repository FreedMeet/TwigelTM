import {useState, useEffect, useRef} from "react";
import type {Comment} from "../types/comment.ts";
import type {CommentMeta, EntityType} from "../api/comments.ts";
import {useCommentsStore} from "../stores/commentsStore.ts";
import {useTeamspacesStore} from "../stores/teamspacesStore.ts";
import {useAuthStore} from "../stores/authStore.ts";

interface CommentsSectionProps {
    entity: EntityType;
    entityId: number;
    meta?: CommentMeta
}

function timeAgo(date: Date | string): string {
    const diff = Date.now() - new Date(date).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}


function CommentItem({
                         comment,
                         currentUserId,
                         onDelete,
                         onUpdate,
                     }: {
    comment: Comment;
    currentUserId: number;
    onDelete: (id: number) => void;
    onUpdate: (id: number, text: string) => void;
}) {
    const [editing, setEditing] = useState(false);
    const [editText, setEditText] = useState(comment.text);
    const [showActions, setShowActions] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const isOwn = comment.author.id === currentUserId;

    const handleEditSave = () => {
        if (editText.trim() && editText !== comment.text) {
            onUpdate(comment.id, editText.trim());
        }
        setEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleEditSave();
        if (e.key === "Escape") {
            setEditText(comment.text);
            setEditing(false);
        }
    };

    useEffect(() => {
        if (editing && textareaRef.current) {
            textareaRef.current.focus();
            textareaRef.current.selectionStart = textareaRef.current.value.length;
        }
    }, [editing]);

    return (
        <div
            className="twg-comment-item"
            onMouseEnter={() => setShowActions(true)}
            onMouseLeave={() => setShowActions(false)}
        >

            <div className="twg-comment-body">
                <div className="twg-comment-meta">
                    <span className="twg-comment-author">{comment.author.username}</span>
                    <span className="twg-comment-time">{timeAgo(comment.createdAt)}</span>

                    {isOwn && showActions && !editing && (
                        <div className="twg-comment-actions">
                            <button
                                className="twg-comment-action-btn"
                                onClick={() => setEditing(true)}
                                title="Edit"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                     strokeWidth="2">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                                </svg>
                            </button>
                            <button
                                className="twg-comment-action-btn twg-comment-action-delete"
                                onClick={() => onDelete(comment.id)}
                                title="Delete"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                     strokeWidth="2">
                                    <polyline points="3 6 5 6 21 6"/>
                                    <path
                                        d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                                    <path d="M10 11v6M14 11v6"/>
                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                                </svg>
                            </button>
                        </div>
                    )}
                </div>

                {editing ? (
                    <div className="twg-comment-edit">
                        <textarea
                            ref={textareaRef}
                            className="twg-comment-edit-textarea"
                            value={editText}
                            onChange={e => setEditText(e.target.value)}
                            onKeyDown={handleKeyDown}
                            rows={2}
                        />
                        <div className="twg-comment-edit-actions">
                            <button className="twg-btn twg-btn-ghost twg-btn-xs"
                                    onClick={() => {
                                        setEditText(comment.text);
                                        setEditing(false);
                                    }}>
                                Cancel
                            </button>
                            <button className="twg-btn twg-btn-primary twg-btn-xs" onClick={handleEditSave}>
                                Save
                            </button>
                        </div>
                    </div>
                ) : (
                    <p className="twg-comment-text">{comment.text}</p>
                )}
            </div>
        </div>
    );
}

export function CommentsSection({entity, entityId, meta}: CommentsSectionProps) {
    const {comments, loading, fetchComments, createComment, updateComment, deleteComment} = useCommentsStore();
    const {currentTeamspaceId} = useTeamspacesStore();
    const {user} = useAuthStore();
    const [text, setText] = useState("");
    const [focused, setFocused] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (currentTeamspaceId) {
            void fetchComments(currentTeamspaceId, entity, entityId, meta);
        }
    }, [currentTeamspaceId, entity, entityId, fetchComments]);

    const handleSubmit = async () => {
        if (!text.trim() || !currentTeamspaceId) return;
        await createComment(currentTeamspaceId, entity, entityId, {text: text.trim()}, meta);
        setText("");
        setFocused(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void handleSubmit();
        if (e.key === "Escape") {
            setText("");
            setFocused(false);
            textareaRef.current?.blur();
        }
    };

    const handleDelete = (commentId: number) => {
        if (currentTeamspaceId) {
            void deleteComment(currentTeamspaceId, entity, entityId, commentId, meta);
        }
    };

    const handleUpdate = (commentId: number, newText: string) => {
        if (currentTeamspaceId) {
            void updateComment(currentTeamspaceId, entity, entityId, commentId, {text: newText}, meta);
        }
    };

    return (
        <div className="twg-comments-section twg-mt-4">
            <div className="twg-comments-header">
                <span className="twg-comments-title">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path
                            d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                    Comments
                </span>
                {comments.length > 0 && (
                    <span className="twg-comments-count">{comments.length}</span>
                )}
            </div>

            <div className={`twg-comment-input-wrap ${focused ? "focused" : ""}`}>
                <textarea
                    ref={textareaRef}
                    className="twg-comment-textarea"
                    placeholder="Write a comment... (⌘+Enter to send)"
                    value={text}
                    rows={focused ? 3 : 1}
                    onChange={e => setText(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onKeyDown={handleKeyDown}
                />
                {focused && (
                    <div className="twg-comment-input-footer">
                        <span className="twg-comment-hint">⌘+Enter to send · Esc to cancel</span>
                        <div className="twg-comment-input-actions">
                            <button
                                className="twg-btn twg-btn-ghost twg-btn-sm"
                                onClick={() => {
                                    setText("");
                                    setFocused(false);
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                className="twg-btn twg-btn-primary twg-btn-sm"
                                onClick={handleSubmit}
                                disabled={!text.trim() || loading}
                            >
                                Send
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="twg-comments-list">
                {loading && comments.length === 0 && (
                    <div className="twg-comments-empty">
                        <span className="twg-text-tertiary twg-text-sm">Loading...</span>
                    </div>
                )}

                {!loading && comments.length === 0 && (
                    <div className="twg-comments-empty">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="1.5">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        </svg>
                        <span>No comments yet</span>
                    </div>
                )}

                {user && comments.map(comment => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        currentUserId={user.id}
                        onDelete={handleDelete}
                        onUpdate={handleUpdate}
                    />
                ))}
            </div>
        </div>
    );
}