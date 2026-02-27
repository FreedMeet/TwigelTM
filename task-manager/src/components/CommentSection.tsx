import {useState, useEffect, useRef} from "react";
import type {Comment} from "../types/comment.ts";
import type {EntityType} from "../api/comments.ts";
import {useCommentsStore} from "../stores/commentsStore.ts";
import {useTeamspacesStore} from "../stores/teamspacesStore.ts";

interface CommentsSectionProps {
    entity: EntityType;
    entityId: number;
    currentUserId: number;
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
                    <span className="twg-comment-author">{comment.author.email}</span>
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

export function CommentsSection({entity, entityId, currentUserId}: CommentsSectionProps) {
    const {comments, loading, fetchComments, createComment, updateComment, deleteComment} = useCommentsStore();
    const {currentTeamspaceId} = useTeamspacesStore();
    const [text, setText] = useState("");
    const [focused, setFocused] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (currentTeamspaceId) {
            void fetchComments(currentTeamspaceId, entity, entityId);
        }
    }, [currentTeamspaceId, entity, entityId]);

    const handleSubmit = async () => {
        if (!text.trim() || !currentTeamspaceId) return;
        await createComment(currentTeamspaceId, entity, entityId, {text: text.trim()});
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
            void deleteComment(currentTeamspaceId, entity, entityId, commentId);
        }
    };

    const handleUpdate = (commentId: number, newText: string) => {
        if (currentTeamspaceId) {
            void updateComment(currentTeamspaceId, entity, entityId, commentId, {text: newText});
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

            {/* Comment list */}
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

                {comments.map(comment => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        currentUserId={currentUserId}
                        onDelete={handleDelete}
                        onUpdate={handleUpdate}
                    />
                ))}
            </div>

            <style>{`
                .twg-comments-section {
                    display: flex;
                    flex-direction: column;
                    gap: var(--twg-space-4);
                }

                .twg-comments-header {
                    display: flex;
                    align-items: center;
                    gap: var(--twg-space-2);
                    padding-bottom: var(--twg-space-3);
                    border-bottom: 1px solid var(--twg-border-subtle);
                }

                .twg-comments-title {
                    display: flex;
                    align-items: center;
                    gap: var(--twg-space-2);
                    font-size: var(--twg-font-size-sm);
                    font-weight: var(--twg-font-weight-semibold);
                    color: var(--twg-text);
                }

                .twg-comments-count {
                    font-size: var(--twg-font-size-xs);
                    font-weight: var(--twg-font-weight-medium);
                    color: var(--twg-text-tertiary);
                    background: var(--twg-bg-tertiary);
                    padding: 1px 7px;
                    border-radius: 10px;
                }

                .twg-comments-list {
                    display: flex;
                    flex-direction: column;
                    gap: var(--twg-space-1);
                }

                .twg-comments-empty {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: var(--twg-space-2);
                    padding: var(--twg-space-8) 0;
                    color: var(--twg-text-tertiary);
                    font-size: var(--twg-font-size-sm);
                }

                /* Comment item */
                .twg-comment-item {
                    display: flex;
                    gap: var(--twg-space-3);
                    padding: var(--twg-space-3);
                    border-radius: var(--twg-radius-lg);
                    transition: background var(--twg-transition-fast);
                }

                .twg-comment-item:hover {
                    background: var(--twg-bg-hover);
                }

                .twg-comment-avatar {
                    flex-shrink: 0;
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    background: var(--twg-blue-bg);
                    color: var(--twg-blue);
                    font-size: 11px;
                    font-weight: var(--twg-font-weight-semibold);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-top: 1px;
                }

                .twg-comment-body {
                    flex: 1;
                    min-width: 0;
                }

                .twg-comment-meta {
                    display: flex;
                    align-items: center;
                    gap: var(--twg-space-2);
                    margin-bottom: var(--twg-space-1);
                }

                .twg-comment-author {
                    font-size: var(--twg-font-size-xs);
                    font-weight: var(--twg-font-weight-semibold);
                    color: var(--twg-text);
                }

                .twg-comment-time {
                    font-size: var(--twg-font-size-xs);
                    color: var(--twg-text-tertiary);
                }

                .twg-comment-actions {
                    display: flex;
                    align-items: center;
                    gap: var(--twg-space-1);
                    margin-left: auto;
                }

                .twg-comment-action-btn {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 24px;
                    height: 24px;
                    border: none;
                    background: transparent;
                    color: var(--twg-text-tertiary);
                    border-radius: var(--twg-radius-md);
                    cursor: pointer;
                    transition: all var(--twg-transition-fast);
                    padding: 0;
                }

                .twg-comment-action-btn:hover {
                    background: var(--twg-bg-selected);
                    color: var(--twg-text);
                }

                .twg-comment-action-delete:hover {
                    background: rgba(239, 68, 68, 0.1);
                    color: #ef4444;
                }

                .twg-comment-text {
                    font-size: var(--twg-font-size-sm);
                    color: var(--twg-text);
                    margin: 0;
                    line-height: var(--twg-line-height-relaxed);
                    white-space: pre-wrap;
                    word-break: break-word;
                }

                /* Edit mode */
                .twg-comment-edit {
                    display: flex;
                    flex-direction: column;
                    gap: var(--twg-space-2);
                }

                .twg-comment-edit-textarea {
                    width: 100%;
                    padding: var(--twg-space-2) var(--twg-space-3);
                    font-size: var(--twg-font-size-sm);
                    font-family: var(--twg-font-family);
                    color: var(--twg-text);
                    background: var(--twg-bg);
                    border: 1px solid var(--twg-blue);
                    border-radius: var(--twg-radius-md);
                    box-shadow: 0 0 0 2px var(--twg-blue-bg);
                    resize: none;
                    outline: none;
                    line-height: var(--twg-line-height-relaxed);
                }

                .twg-comment-edit-actions {
                    display: flex;
                    justify-content: flex-end;
                    gap: var(--twg-space-2);
                }

                /* Input area */
                .twg-comment-input-wrap {
                    border: 1px solid var(--twg-border);
                    border-radius: var(--twg-radius-lg);
                    overflow: hidden;
                    transition: border-color var(--twg-transition-fast), box-shadow var(--twg-transition-fast);
                    background: var(--twg-bg);
                }

                .twg-comment-input-wrap.focused {
                    border-color: var(--twg-blue);
                    box-shadow: 0 0 0 2px var(--twg-blue-bg);
                }

                .twg-comment-textarea {
                    width: 100%;
                    padding: var(--twg-space-3) var(--twg-space-4);
                    font-size: var(--twg-font-size-sm);
                    font-family: var(--twg-font-family);
                    color: var(--twg-text);
                    background: transparent;
                    border: none;
                    outline: none;
                    resize: none;
                    line-height: var(--twg-line-height-relaxed);
                    display: block;
                    transition: height var(--twg-transition-fast);
                }

                .twg-comment-textarea::placeholder {
                    color: var(--twg-text-disabled);
                }

                .twg-comment-input-footer {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: var(--twg-space-2) var(--twg-space-3);
                    border-top: 1px solid var(--twg-border-subtle);
                    background: var(--twg-bg-secondary);
                }

                .twg-comment-hint {
                    font-size: var(--twg-font-size-xs);
                    color: var(--twg-text-disabled);
                }

                .twg-comment-input-actions {
                    display: flex;
                    align-items: center;
                    gap: var(--twg-space-2);
                }

                /* Buttons */
                .twg-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: var(--twg-space-2);
                    border: none;
                    border-radius: var(--twg-radius-md);
                    font-family: var(--twg-font-family);
                    font-weight: var(--twg-font-weight-medium);
                    cursor: pointer;
                    transition: all var(--twg-transition-fast);
                    white-space: nowrap;
                }

                .twg-btn:disabled {
                    opacity: 0.4;
                    cursor: not-allowed;
                }

                .twg-btn-sm {
                    font-size: var(--twg-font-size-xs);
                    padding: var(--twg-space-1) var(--twg-space-3);
                    height: 28px;
                }

                .twg-btn-xs {
                    font-size: var(--twg-font-size-xs);
                    padding: 2px var(--twg-space-2);
                    height: 24px;
                }

                .twg-btn-primary {
                    background: var(--twg-blue);
                    color: #fff;
                }

                .twg-btn-primary:hover:not(:disabled) {
                    background: var(--twg-blue-hover);
                }

                .twg-btn-ghost {
                    background: transparent;
                    color: var(--twg-text-secondary);
                }

                .twg-btn-ghost:hover:not(:disabled) {
                    background: var(--twg-bg-selected);
                    color: var(--twg-text);
                }
            `}</style>
        </div>
    );
}