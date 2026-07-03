import { Globe, Lock, Edit, Users, Mail, UserPlus, X, Copy, Trash } from 'lucide-react'
import { type FC, useMemo, useState, useEffect } from "react"
import { MemberRow } from "./TeamspaceMemberRow.tsx"
import { filterAndSortItems } from "../../utils/filterAndSort.ts"
import { memberConfig } from "../../lib/filtersConfigs.ts"
import { UserRole } from "@shared/types/enums.ts"
import type { UpdateTeamspaceDto } from '@shared/schemas/teamspace.schemas.ts'
import type { UpdateTeamspaceMemberRoleDto } from '@shared/schemas/member.schemas.ts'
import type { CreateInvitationDto } from '@shared/schemas/invitation.schemas.ts'
import { useInvitationStore } from '../../stores/invitationStore.ts'
import { formatDate } from '../../utils/formatDate.ts'
import { useMembersStore } from "../../stores/membersStore.ts"
import type { TeamspaceFullDto, TeamspaceMemberDto, UserCompactDto } from "@shared/schemas/response.schemas.ts"
import { useTeamspacesStore } from 'src/stores/teamspacesStore.ts'

type Props = {
    teamspaceId: number
    loading: boolean
    currentUser: UserCompactDto
    updateTeamspace: (teamspaceId: number, dto: UpdateTeamspaceDto) => Promise<TeamspaceFullDto | null>
    deleteTeamspace: (teamspaceId: number) => Promise<boolean>
    updateMember: (teamspaceId: number, userId: number, dto: UpdateTeamspaceMemberRoleDto) => Promise<TeamspaceMemberDto | null>
    members: TeamspaceMemberDto[]
}

const ROLE_OPTIONS = Object.values(UserRole)

export const TeamspaceEditForm: FC<Props> = ({
    teamspaceId, currentUser, deleteTeamspace,
    updateTeamspace, members, updateMember
}) => {
    const teamspace = useTeamspacesStore(s => s.teamspacesMap[teamspaceId])

    const [isEditName, setIsEditName] = useState(false)
    const [editingName, setEditingName] = useState('')

    const {
        invitations,
        fetchInvitations,
        createInvitation,
        revokeInvitation,
        loading: invLoading
    } = useInvitationStore()
    const { deleteMember } = useMembersStore()

    const [inviteType, setInviteType] = useState<'byEmail' | 'byUserId'>('byEmail')
    const [inviteEmail, setInviteEmail] = useState('')
    const [inviteUserId, setInviteUserId] = useState('')
    const [inviteRole, setInviteRole] = useState<UserRole>(UserRole.viewer)

    useEffect(() => {
        if (!teamspace?.id) return
        void fetchInvitations(teamspace.id)
    }, [teamspace?.id])

    const filteredMembers = useMemo(() =>
        filterAndSortItems(members, memberConfig, { sortBy: 'role' })
        , [members])

    const pendingInvitations = useMemo(() =>
        invitations.filter(i => i.status === 'pending')
        , [invitations])

    if (!teamspace) return null

    const handleStartEdit = () => {
        setEditingName(teamspace.name)
        setIsEditName(true)
    }

    const handleSubmitName = async (userId?: number, role?: UserRole) => {
        const dto: UpdateTeamspaceDto = { name: editingName }
        if (userId && role) {
            await updateMember(teamspace.id, userId, { role })
        }
        await updateTeamspace(teamspace.id, dto)
    }

    const handleSendInvite = async () => {
        if (inviteType === 'byEmail' && !inviteEmail.trim()) return
        if (inviteType === 'byUserId' && !inviteUserId.trim()) return

        const dto: CreateInvitationDto = inviteType === 'byEmail'
            ? { type: 'byEmail', email: inviteEmail.trim(), role: inviteRole }
            : { type: 'byUserId', userId: Number(inviteUserId), role: inviteRole }

        const result = await createInvitation(teamspace.id, dto)
        if (result) {
            setInviteEmail('')
            setInviteUserId('')
        }
    }

    const copyToClipboard = (text: string) => {
        if (navigator.clipboard) {
            void navigator.clipboard.writeText(text)
        } else {
            const el = document.createElement('textarea')
            el.value = text
            el.style.position = 'fixed'
            el.style.opacity = '0'
            document.body.appendChild(el)
            el.select()
            document.execCommand('copy')
            document.body.removeChild(el)
        }
    }

    const isCanEdit = members
        .filter(m => m.user?.id === currentUser.id)
        .some(m => m.role === 'admin')


    return (
        <div className="twg-teamspace-info">
            <div className="twg-teamspace-info-header">
                <div className="twg-teamspace-info-avatar">
                    {teamspace.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="twg-teamspace-info-title">
                    <h2 className="twg-teamspace-info-name twg-flex twg-gap-2 items-center">
                        {isEditName ? (
                            <input
                                type="text"
                                value={editingName}
                                onChange={(e) => setEditingName(e.target.value)}
                                onBlur={() => {
                                    setIsEditName(false)
                                    void handleSubmitName()
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') e.currentTarget.blur()
                                    else if (e.key === 'Escape') {
                                        setIsEditName(false)
                                    }
                                }}
                                autoFocus
                                className="twg-form-input"
                            />
                        ) : (
                            <>
                                {teamspace.name}
                                <Edit className="cursor-pointer" size={16} onClick={handleStartEdit} />
                            </>
                        )}
                    </h2>
                    {!isEditName && (
                        <div className="twg-teamspace-info-badge">
                            {teamspace.isPrivate ? <><Lock size={11} /> Private</> : <><Globe size={11} /> Public</>}
                        </div>
                    )}
                </div>
                {!isEditName && !teamspace.isPrivate && (
                    <Trash className="cursor-pointer" onClick={() => deleteTeamspace(teamspace.id)} size={16} />
                )}
            </div>

            <div className="twg-teamspace-info-section">
                <div className="twg-teamspace-info-section-title">
                    <Users size={13} />
                    Members
                    <span className="twg-teamspace-info-count">{members.length}</span>
                </div>
                <div className="twg-teamspace-info-members">
                    {filteredMembers.map(member => (
                        <MemberRow
                            key={member.id}
                            member={member}
                            currentUser={currentUser}
                            canEdit={isCanEdit}
                            submit={handleSubmitName}
                            onDelete={(userId) => deleteMember(teamspace.id, userId)}
                        />
                    ))}
                </div>
            </div>

            {isCanEdit && !teamspace.isPrivate && (
                <div className="twg-teamspace-info-section">
                    <div className="twg-teamspace-info-section-title">
                        <Mail size={13} />
                        Invitations
                        {pendingInvitations.length > 0 && (
                            <span className="twg-teamspace-info-count">{pendingInvitations.length}</span>
                        )}
                    </div>

                    {pendingInvitations.length > 0 && (
                        <div className="twg-teamspace-info-members twg-mb-3">
                            {pendingInvitations.map(inv => (
                                <div key={inv.id} className="twg-member-row">
                                    <div className="twg-member-info">
                                        <div className="twg-member-avatar">
                                            <Mail size={14} />
                                        </div>
                                        <div>
                                            <div className="twg-member-name">
                                                {inv.email ?? `User #${inv.invitedUserId}`}
                                            </div>
                                            <div className="twg-member-role">
                                                {inv.role} · expires {formatDate(inv.expiresAt)}
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        className="twg-btn twg-btn-ghost twg-btn-sm"
                                        onClick={() => void revokeInvitation(teamspace.id, inv.id)}
                                        title="Revoke"
                                    >
                                        <X size={14} />
                                    </button>
                                    <button
                                        className="twg-btn twg-btn-ghost twg-btn-sm"
                                        onClick={() => copyToClipboard(`${window.location.origin}/invite/${inv.token}`)}
                                        title="Copy invite link"
                                    >
                                        <Copy size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="twg-flex twg-gap-2 twg-flex-col">
                        <div className="twg-flex twg-gap-2">
                            <button
                                className={`twg-btn twg-btn-sm ${inviteType === 'byEmail' ? 'twg-btn-primary' : 'twg-btn-ghost'}`}
                                onClick={() => setInviteType('byEmail')}
                            >
                                <Mail size={13} /> Email
                            </button>
                            <button
                                className={`twg-btn twg-btn-sm ${inviteType === 'byUserId' ? 'twg-btn-primary' : 'twg-btn-ghost'}`}
                                onClick={() => setInviteType('byUserId')}
                            >
                                <UserPlus size={13} /> User ID
                            </button>
                        </div>

                        <div className="twg-flex twg-gap-2">
                            {inviteType === 'byEmail' ? (
                                <input
                                    type="email"
                                    placeholder="email@example.com"
                                    value={inviteEmail}
                                    onChange={(e) => setInviteEmail(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') void handleSendInvite()
                                    }}
                                    className="twg-form-input twg-flex-1"
                                />
                            ) : (
                                <input
                                    type="number"
                                    placeholder="User ID"
                                    value={inviteUserId}
                                    onChange={(e) => setInviteUserId(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') void handleSendInvite()
                                    }}
                                    className="twg-form-input twg-flex-1"
                                />
                            )}

                            <select
                                value={inviteRole}
                                onChange={(e) => setInviteRole(e.target.value as UserRole)}
                                className="twg-form-input"
                            >
                                {ROLE_OPTIONS.map(role => (
                                    <option key={role} value={role}>{role}</option>
                                ))}
                            </select>
                        </div>

                        <button
                            className="twg-btn twg-btn-primary"
                            onClick={handleSendInvite}
                            disabled={invLoading || (inviteType === 'byEmail' ? !inviteEmail.trim() : !inviteUserId.trim())}
                        >
                            {invLoading ? 'Sending...' : 'Send Invite'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
