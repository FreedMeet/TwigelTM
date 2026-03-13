import { Users, Lock, Globe, Edit } from 'lucide-react'
import { type FC, useMemo, useState } from "react";
import { MemberRow } from "./TeamspaceMemberRow.tsx";
import { filterAndSortItems } from "../../utils/filterAndSort.ts";
import { memberConfig } from "../../lib/filtersConfigs.ts";
import type {
    UserProfile as User, TeamspaceWithUsers as Teamspace,
    MemberWithUser
} from "@shared/types/models.ts"
import { UserRole } from "@shared/types/enums.ts"
import type { UpdateTeamspaceDto } from '@shared/schemas/teamspace.schemas.ts';
import type { UpdateTeamspaceMemberRoleDto } from '@shared/schemas/member.schemas.ts';

type Props = {
    teamspace: Teamspace
    loading: boolean
    currentUser: User
    updateTeamspace: (teamspaceId: number,
        dto: UpdateTeamspaceDto) => Promise<Teamspace | null>
    updateMember: (teamspaceId: number, userId: number,
        dto: UpdateTeamspaceMemberRoleDto) => Promise<MemberWithUser | null>
    members: MemberWithUser[]
}

export const TeamspaceEditForm: FC<Props> = ({ teamspace, currentUser, updateTeamspace, members, updateMember }) => {

    const [teamspaceName, setTeamspaceName] = useState<string>(teamspace.name)

    const handleSubmit = async (userId?: number, role?: UserRole) => {

        const dto: UpdateTeamspaceDto = {
            name: teamspaceName
        };

        if (userId && role) {
            const memberDto: UpdateTeamspaceMemberRoleDto = {
                role
            }

            await updateMember(teamspace.id, userId, memberDto)
        }

        await updateTeamspace(teamspace.id, dto)
    };
    const isCanEdit = members.filter(m => m.user !== null && m.user.id === currentUser.id).some(m => m.role === 'admin')

    const [isEditName, setIsEditName] = useState<boolean>(false)

    const filteredMembers = useMemo(() => {
        return filterAndSortItems(members, memberConfig, {
            sortBy: 'role',
        })
    }, [members])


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
                                value={teamspaceName}
                                onChange={(e) => setTeamspaceName(e.target.value)}
                                onBlur={() => {
                                    setIsEditName(false);
                                    void handleSubmit();
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.currentTarget.blur();
                                    } else if (e.key === 'Escape') {
                                        setTeamspaceName(teamspace.name);
                                        setIsEditName(false);
                                    }
                                }}
                                autoFocus
                                className="twg-form-input"
                                required
                            />
                        ) : (
                            <>
                                {teamspace.name}
                                <Edit className="cursor-pointer" size={16} onClick={() => setIsEditName(true)} />
                            </>
                        )}
                    </h2>
                    {!isEditName && (
                        <div className="twg-teamspace-info-badge">
                            {teamspace.isPrivate
                                ? <><Lock size={11} /> Private</>
                                : <><Globe size={11} /> Public</>
                            }
                        </div>
                    )}
                </div>
            </div>

            <div className="twg-teamspace-info-section">
                <div className="twg-teamspace-info-section-title">
                    <Users size={13} />
                    Members
                    <span className="twg-teamspace-info-count">{members.length}</span>
                </div>

                <div className="twg-teamspace-info-members">
                    {filteredMembers.map(member => {
                        return (
                            <MemberRow
                                key={member.id}
                                member={member}
                                currentUser={currentUser}
                                canEdit={isCanEdit}
                                submit={handleSubmit}
                            />
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
