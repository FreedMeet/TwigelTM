import {useEffect} from "react"
import {useNavigate, useParams} from "react-router-dom"
import {useInvitationStore} from "../../stores/invitationStore.ts"
import {useAuthStore} from "../../stores/authStore.ts"
import {Loader2, CheckCircle, XCircle} from "lucide-react"

export const InvitePage = () => {
    const {token} = useParams<{ token: string }>()
    const navigate = useNavigate()
    const {user} = useAuthStore()
    const {
        currentInvitation,
        getInvitationByToken,
        acceptInvitation,
        declineInvitation,
        loading,
        error
    } = useInvitationStore()

    useEffect(() => {
        if (token) {
            void getInvitationByToken(token)
        }
    }, [token, getInvitationByToken])

    useEffect(() => {
        if (loading || !currentInvitation || !token) return

        if (!user) {
            // Если юзера нет, формируем ссылку на логин/регистрацию
            const emailParam = currentInvitation.email ? `&email=${encodeURIComponent(currentInvitation.email)}` : ''
            // Если мы знаем, что такого email в системе нет (инвайт новый), можно сразу открыть регистрацию
            const registerMode = !currentInvitation.invitedUserId ? '&register=true' : ''

            navigate(`/login?redirect=/invite/${token}${emailParam}${registerMode}`)
        }
    }, [currentInvitation, user, token, loading, navigate])

    const handleAccept = async () => {
        if (!token) return
        const ok = await acceptInvitation(token)
        if (ok) navigate('/')
    }

    const handleDecline = async () => {
        if (!token) return
        const ok = await declineInvitation(token)
        if (ok) navigate('/')
    }

    if (loading) {
        return (
            <div className="twg-auth">
                <div className="twg-auth-container twg-flex twg-justify-center">
                    <Loader2 className="twg-animate-spin" size={32}/>
                </div>
            </div>
        )
    }

    if (error || !currentInvitation) {
        return (
            <div className="twg-auth">
                <div className="twg-auth-container">
                    <div className="twg-auth-header">
                        <XCircle size={32} className="twg-text-red-500"/>
                        <h1 className="twg-auth-title">Invalid Invite</h1>
                        <p className="twg-auth-subtitle">This invitation link is invalid or has expired.</p>
                    </div>
                    <button className="twg-btn twg-btn-primary twg-w-full" onClick={() => navigate('/')}>
                        Go Home
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="twg-auth">
            <div className="twg-auth-container">
                <div className="twg-auth-header">
                    <CheckCircle size={32} className="twg-text-green-500"/>
                    <h1 className="twg-auth-title">You're invited!</h1>
                    <p className="twg-auth-subtitle">
                        You've been invited to join as <strong>{currentInvitation.role}</strong>
                    </p>
                    {user && (
                        <p className="twg-text-sm twg-opacity-70">Залогинен как: {user.email}</p>
                    )}
                </div>

                <div className="twg-flex twg-gap-2">
                    <button className="twg-btn twg-btn-primary twg-flex-1" onClick={handleAccept}>
                        Accept
                    </button>
                    <button className="twg-btn twg-btn-ghost twg-flex-1" onClick={handleDecline}>
                        Decline
                    </button>
                </div>
            </div>
        </div>
    )
}