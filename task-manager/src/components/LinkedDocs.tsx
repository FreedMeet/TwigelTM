import { useState, useMemo, useEffect, useRef } from 'react'
import { FileText, Loader2, X, Plus } from 'lucide-react'
import { useDocsStore } from 'src/stores/docsStore'
import { useTeamspacesStore } from 'src/stores/teamspacesStore'
import { useAsideStore } from 'src/stores/asideStore'
import { DocViewForm } from 'src/pages/docs/components/DocViewForm'
import { useTheme } from 'src/contexts/Theme/ThemeContext'
import type { DocCompactDto } from "@shared/schemas/response.schemas.ts";

interface LinkedDocsProps {
    entityType: 'project' | 'task'
    entityId: number
    onUpdate?: () => void
}

export function LinkedDocs({ entityType, entityId, onUpdate }: LinkedDocsProps) {
    const { docs, fetchDocs, updateDoc } = useDocsStore()
    const { currentTeamspaceId } = useTeamspacesStore()
    const { pushAside } = useAsideStore()
    const { theme } = useTheme()

    const [searching, setSearching] = useState(false)
    const [query, setQuery] = useState('')
    const [linking, setLinking] = useState<number | null>(null)
    const [unlinking, setUnlinking] = useState<number | null>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const linkedDocs = useMemo(() =>
        docs.filter(d =>
            entityType === 'project' ? d.projectId === entityId : d.taskId === entityId), [docs, entityType, entityId])

    useEffect(() => {
        if (searching && currentTeamspaceId) {
            void fetchDocs(currentTeamspaceId)
        }
    }, [searching, currentTeamspaceId])

    useEffect(() => {
        if (searching) inputRef.current?.focus()
    }, [searching])

    const linkedIds = useMemo(() => new Set(linkedDocs.map(d => d.id)), [linkedDocs])

    const suggestions = useMemo(() => {
        if (!query.trim()) return []
        return docs.filter(d =>
            !linkedIds.has(d.id) &&
            d.title.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 6)
    }, [docs, query, linkedIds])

    const handleLink = async (doc: DocCompactDto) => {
        if (!currentTeamspaceId) return
        setLinking(doc.id)
        await updateDoc(currentTeamspaceId, doc.id, {
            [entityType === 'project' ? 'projectId' : 'taskId']: entityId
        })
        setLinking(null)
        setQuery('')
        setSearching(false)
        onUpdate?.()
    }

    const handleUnlink = async (doc: DocCompactDto) => {
        if (!currentTeamspaceId) return
        setUnlinking(doc.id)
        await updateDoc(currentTeamspaceId, doc.id, {
            [entityType === 'project' ? 'projectId' : 'taskId']: null
        })
        setUnlinking(null)
        onUpdate?.()
    }

    const handleBlur = () => {
        setTimeout(() => {
            setSearching(false)
            setQuery('')
        }, 150)
    }

    return (
        <div className="twg-attachments">
            <div className="twg-attachments-header">
                <span className="twg-attachments-title">
                    <FileText size={14} />
                    Documents
                    {linkedDocs.length > 0 && (
                        <span className="twg-attachments-count">{linkedDocs.length}</span>
                    )}
                </span>
            </div>

            {searching ? (
                <div className="twg-linked-doc-search">
                    <input
                        ref={inputRef}
                        className="twg-form-input"
                        placeholder="Search documents..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onBlur={handleBlur}
                        onKeyDown={e => e.key === 'Escape' && setSearching(false)}
                    />
                    {suggestions.length > 0 && (
                        <div className="twg-linked-doc-suggestions">
                            {suggestions.map(doc => (
                                <div
                                    key={doc.id}
                                    className="twg-linked-doc-suggestion-item"
                                    onMouseDown={e => e.preventDefault()}
                                    onClick={() => handleLink(doc)}
                                >
                                    <FileText size={14} />
                                    <span>{doc.title}</span>
                                    {linking === doc.id && (
                                        <Loader2 size={14} style={{ animation: 'twg-spin 0.8s linear infinite' }} />
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <button
                    className="twg-linked-doc-add-btn"
                    onClick={() => setSearching(true)}
                >
                    <Plus size={14} />
                    Link document
                </button>
            )}

            {linkedDocs.length === 0 && (
                <div className="twg-comments-empty">
                    <FileText size={14} />
                    <span>No documents linked</span>
                </div>
            )}

            {linkedDocs.length > 0 && (
                <div className="twg-attachments-list">
                    {linkedDocs.map(doc => (
                        <div key={doc.id} className="twg-linked-doc-item">
                            <FileText size={14} />
                            <span
                                className="twg-linked-doc-title twg-linked-doc-title--clickable"
                                onClick={() => pushAside(doc.title, <DocViewForm doc={doc} theme={theme} />)}
                            >
                                {doc.title}
                            </span>
                            {unlinking === doc.id
                                ? <Loader2 size={14} style={{ animation: 'twg-spin 0.8s linear infinite' }} />
                                : <X size={14} className="cursor-pointer twg-unlink-btn"
                                    onClick={() => handleUnlink(doc)} />
                            }
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
