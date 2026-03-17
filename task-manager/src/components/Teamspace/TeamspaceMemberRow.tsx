import { useState, useRef, useEffect } from 'react'
import {ChevronDown, Check, Trash} from 'lucide-react'
import type { UserRole } from "@shared/types/enums.ts"
import { getAvatarColor, getInitials, roleConfig } from "../../utils/utilities.tsx";
import type {
    MemberWithUser as TeamspaceUsersRole,
    UserProfile as User
} from "@shared/types/models.ts";

interface MemberRowProps {
    member: TeamspaceUsersRole
    currentUser: User
    canEdit: boolean
    submit: (userId?: number, role?: UserRole) => Promise<void>
    onDelete: (userId: number) => Promise<void>
}

const roles: UserRole[] = ['admin', 'editor', 'viewer']

export function MemberRow({ member, canEdit, currentUser, submit, onDelete }: MemberRowProps) {

    const { user, role } = member
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (!open) return
        const handler = (e: MouseEvent) => {
            if (!dropdownRef.current?.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [open])

    if (!user) return null

    const isCurrentUser = user.id === currentUser.id

    const config = role ? roleConfig[role] : null
    const color = getAvatarColor(user.username)

    return (
        <div className="twg-teamspace-info-member">
            <div
                className="twg-teamspace-info-member-avatar"
                style={{ background: color }}
            >
                {user.avatar
                    ? <img src={user.avatar} alt={user.username} />
                    : getInitials(user.username)
                }
            </div>

            <div className="twg-teamspace-info-member-info">
                <span className="twg-teamspace-info-member-name ">
                    <span>{user.username}</span>
                    {isCurrentUser && (
                        <span className="twg-member-you-badge">you</span>
                    )}
                </span>
                <span className="twg-teamspace-info-member-email">
                    {user.email}
                </span>
            </div>

            {config && (
                <div className="twg-member-role-wrapper" ref={dropdownRef}>
                    <button
                        type="button"
                        className={`twg-teamspace-info-role ${canEdit && !isCurrentUser ? 'twg-role-clickable' : ''}`}
                        style={{ color: config.color, borderColor: `${config.color}30` }}
                        onClick={() => canEdit && !isCurrentUser && setOpen(v => !v)}
                    >
                        {config.icon}
                        {config.label}

                        {canEdit && !isCurrentUser && (
                            <ChevronDown
                                size={10}
                                className="twg-role-chevron"
                                style={{
                                    opacity: 0.5,
                                    transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                                    transition: 'transform 0.15s ease',
                                }}
                            />
                        )}
                    </button>

                    {open && (
                        <div className="twg-role-dropdown">
                            {roles.map(r => {
                                const rc = roleConfig[r]
                                const isActive = r === role
                                return (
                                    <button
                                        type="button"
                                        key={r}
                                        onClick={() => {
                                            void submit(user.id, r)
                                            setOpen(false)
                                        }}
                                        className={`twg-role-option ${isActive ? 'twg-role-option--active' : ''}`}
                                    >
                                        <span className="twg-role-option-icon" style={{ color: rc.color }}>
                                            {rc.icon}
                                        </span>
                                        <span className="twg-role-option-label">{rc.label}</span>
                                        {isActive && (
                                            <Check size={11} className="twg-role-option-check" />
                                        )}
                                    </button>
                                )
                            })}
                        </div>
                    )}


                    {canEdit && !isCurrentUser && (
                        <button
                            type="button"
                            className="twg-member-delete-btn cursor-pointer"
                            onClick={() => void onDelete(user.id)}
                            title="Remove member"
                        >
                            <Trash size={14} />
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}
