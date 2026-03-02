import {Users, Lock, Globe, Crown, Edit2, Eye} from 'lucide-react'
import type {UserRole} from '../../types/enums.ts'
import type {Teamspace} from "../../types/teamspace.ts";

const roleConfig: Record<UserRole, { label: string; icon: React.ReactNode; color: string }> = {
    admin: {
        label: 'Admin',
        icon: <Crown size={11}/>,
        color: 'var(--twg-orange)',
    },
    editor: {
        label: 'Editor',
        icon: <Edit2 size={11}/>,
        color: 'var(--twg-blue)',
    },
    viewer: {
        label: 'Viewer',
        icon: <Eye size={11}/>,
        color: 'var(--twg-text-tertiary)',
    },
}

function getInitials(username: string) {
    return username.slice(0, 2).toUpperCase()
}

function getAvatarColor(username: string) {
    const colors = [
        '#2eaadc', '#10B981', '#8B5CF6', '#F59E0B',
        '#EF4444', '#06B6D4', '#84CC16', '#F97316',
    ]
    let hash = 0
    for (let i = 0; i < username.length; i++) {
        hash = username.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
}

export const TeamspaceEditForm = ({teamspace}: { teamspace: Teamspace }) => {
    const rolesMap = Object.fromEntries(
        teamspace.userRoles.map(r => [r.userId, r.role])
    )

    const roleOrder: Record<UserRole, number> = {admin: 0, editor: 1, viewer: 2}
    const sortedUsers = [...teamspace.users].sort((a, b) => {
        const ra = roleOrder[rolesMap[a.id]] ?? 99
        const rb = roleOrder[rolesMap[b.id]] ?? 99
        return ra - rb
    })

    return (
        <div className="twg-teamspace-info">

            {/* Header */}
            <div className="twg-teamspace-info-header">
                <div className="twg-teamspace-info-avatar">
                    {teamspace.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="twg-teamspace-info-title">
                    <h2 className="twg-teamspace-info-name">{teamspace.name}</h2>
                    <div className="twg-teamspace-info-badge">
                        {teamspace.isPrivate
                            ? <><Lock size={11}/> Private</>
                            : <><Globe size={11}/> Public</>
                        }
                    </div>
                </div>
            </div>

            {/* Members */}
            <div className="twg-teamspace-info-section">
                <div className="twg-teamspace-info-section-title">
                    <Users size={13}/>
                    Members
                    <span className="twg-teamspace-info-count">{teamspace.users.length}</span>
                </div>

                <div className="twg-teamspace-info-members">
                    {sortedUsers.map(user => {
                        const role = rolesMap[user.id] as UserRole | undefined
                        const config = role ? roleConfig[role] : null
                        const color = getAvatarColor(user.username)

                        return (
                            <div key={user.id} className="twg-teamspace-info-member">
                                <div
                                    className="twg-teamspace-info-member-avatar"
                                    style={{background: color}}
                                >
                                    {user.avatar
                                        ? <img src={user.avatar} alt={user.username}/>
                                        : getInitials(user.username)
                                    }
                                </div>

                                <div className="twg-teamspace-info-member-info">
                                    <span className="twg-teamspace-info-member-name">
                                        {user.username}
                                    </span>
                                    <span className="twg-teamspace-info-member-email">
                                        {user.email}
                                    </span>
                                </div>

                                {config && (
                                    <div
                                        className="twg-teamspace-info-role"
                                        style={{color: config.color, borderColor: `${config.color}30`}}
                                    >
                                        {config.icon}
                                        {config.label}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}