import {Globe, Lock} from 'lucide-react'
import {type FC, useState} from "react"
import type {CreateTeamspaceDto} from '@shared/schemas/teamspace.schemas.ts'

type Props = {
    createTeamspace: (dto: CreateTeamspaceDto) => Promise<unknown>
    onSuccess: () => void
}

export const TeamspaceCreateForm: FC<Props> = ({createTeamspace, onSuccess}) => {
    const [name, setName] = useState('')
    const [isPrivate, setIsPrivate] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!name.trim()) return
        setLoading(true)
        const result = await createTeamspace({name: name.trim(), isPrivate})
        setLoading(false)
        if (result) onSuccess()
    }

    return (
        <div className="twg-teamspace-info">
            <div className="twg-teamspace-info-header">
                <div className="twg-teamspace-info-avatar">
                    {name ? name.slice(0, 2).toUpperCase() : '?'}
                </div>
                <div className="twg-teamspace-info-title">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') void handleSubmit()
                        }}
                        placeholder="Teamspace name"
                        className="twg-form-input"
                        autoFocus
                    />
                    <button
                        className="twg-teamspace-info-badge"
                        onClick={() => setIsPrivate(p => !p)}
                        type="button"
                    >
                        {isPrivate
                            ? <><Lock size={11}/> Private</>
                            : <><Globe size={11}/> Public</>
                        }
                    </button>
                </div>
            </div>

            <button
                className="twg-btn twg-btn-primary twg-w-full"
                onClick={handleSubmit}
                disabled={!name.trim() || loading}
            >
                {loading ? 'Creating...' : 'Create Teamspace'}
            </button>
        </div>
    )
}
