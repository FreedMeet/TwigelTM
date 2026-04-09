import { useState, useMemo, useEffect, useRef } from 'react'
import { Users, Loader2, X, Plus, User } from 'lucide-react'
import { useProjectsStore } from 'src/stores/projectsStore'
import { useMembersStore } from 'src/stores/membersStore'
import { useTeamspacesStore } from 'src/stores/teamspacesStore'
import { MembershipStatus } from '@shared/types/enums'
import { useAuthStore } from 'src/stores/authStore'
import type { ProjectMemberDto } from "@shared/schemas/response.schemas.ts";

interface ProjectMembersProps {
    projectId: number
    managerId: number
    members: ProjectMemberDto[]
    onUpdate?: () => void
}

export function ProjectMembers({ projectId, managerId, members: projectMembers, onUpdate }: ProjectMembersProps) {
    const { addMember, removeMember } = useProjectsStore()
    const { user } = useAuthStore()
    const { members: teamMembers, fetchMembers } = useMembersStore()
    const currentTeamspaceId = useTeamspacesStore(s => s.getCurrentTeamspaceId())
    const [searching, setSearching] = useState(false)
    const [query, setQuery] = useState('')
    const [adding, setAdding] = useState<number | null>(null)
    const [removing, setRemoving] = useState<number | null>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const isManager = user?.id === managerId

    useEffect(() => {
        if (searching) {
            void fetchMembers(currentTeamspaceId)
        }
    }, [searching, currentTeamspaceId])

    useEffect(() => {
        if (searching) inputRef.current?.focus()
    }, [searching])

    const memberUserIds = useMemo(
        () => new Set(projectMembers.map(m => m.id)),
        [projectMembers]
    )

    const teamMembersMap = useMemo(
        () => Object.fromEntries(teamMembers.filter(tm => tm.user).map(tm => [tm.user!.id, tm])),
        [teamMembers]
    )

    const suggestions = useMemo(() => {
        if (!query.trim()) return []
        return teamMembers.filter(tm => {
            if (!tm.user) return false
            if (memberUserIds.has(tm.user.id)) return false
            const username = tm.user.username?.toLowerCase() ?? ''
            const email = tm.user.email?.toLowerCase() ?? ''
            const q = query.toLowerCase()
            return username.includes(q) || email.includes(q)
        }).slice(0, 6)
    }, [teamMembers, query, memberUserIds])

    const handleAdd = async (userId: number) => {
        setAdding(userId)
        await addMember(currentTeamspaceId, projectId, { userId, status: MembershipStatus.active })
        setAdding(null)
        setQuery('')
        setSearching(false)
        onUpdate?.()
    }

    const handleRemove = async (member: ProjectMemberDto) => {
        setRemoving(member.id)
        await removeMember(currentTeamspaceId, projectId, member.id)
        setRemoving(null)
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
                    <Users size={14} />
                    Members
                    {projectMembers.length > 0 && (
                        <span className="twg-attachments-count">{projectMembers.length}</span>
                    )}
                </span>
            </div>

            {searching ? (
                <div className="twg-linked-doc-search">
                    <input
                        ref={inputRef}
                        className="twg-form-input"
                        placeholder="Search by username or email..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onBlur={handleBlur}
                        onKeyDown={e => e.key === 'Escape' && setSearching(false)}
                    />
                    {suggestions.length > 0 && (
                        <div className="twg-linked-doc-suggestions">
                            {suggestions.map(tm => {
                                const user = tm.user!
                                const userId = user.id
                                const displayName = user.username || user.email
                                return (
                                    <div
                                        key={userId}
                                        className="twg-linked-doc-suggestion-item"
                                        onMouseDown={e => e.preventDefault()}
                                        onClick={() => handleAdd(userId)}
                                    >
                                        <User size={14} />
                                        <span style={{ flex: 1 }}>{displayName}</span>
                                        {tm.role && (
                                            <span style={{ opacity: 0.45, fontSize: '0.75rem' }}>{tm.role}</span>
                                        )}
                                        {displayName !== user.email && (
                                            <span style={{ opacity: 0.5, fontSize: '0.75rem' }}>{user.email}</span>
                                        )}
                                        {adding === userId && (
                                            <Loader2 size={14} style={{ animation: 'twg-spin 0.8s linear infinite' }} />
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            ) : (
                isManager && (
                    <button className="twg-linked-doc-add-btn" onClick={() => setSearching(true)}>
                        <Plus size={14} />
                        Add member
                    </button>
                )
            )}

            {projectMembers.length === 0 && (
                <div className="twg-comments-empty">
                    <Users size={14} />
                    <span>No members added</span>
                </div>
            )}

            {projectMembers.length > 0 && (
                <div className="twg-attachments-list">
                    {projectMembers.map(member => {
                        const tm = teamMembersMap[member.id]
                        const role = tm?.role

                        const displayName = `${member.user.username} · ${member.user.email}`

                        return (
                            <div key={member.id} className="twg-linked-doc-item">
                                <User size={14} />
                                <span className="twg-linked-doc-title">{displayName}</span>
                                {role && (
                                    <span style={{
                                        opacity: 0.45,
                                        fontSize: "0.7rem",
                                        marginLeft: "auto",
                                        marginRight: "4px"
                                    }}>
                                        {role}
                                    </span>
                                )}
                                {isManager && (removing === member.id
                                    ? <Loader2 size={14} style={{ animation: 'twg-spin 0.8s linear infinite' }} />
                                    : <X size={14} className="cursor-pointer twg-unlink-btn"
                                        onClick={() => handleRemove(member)} />
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
