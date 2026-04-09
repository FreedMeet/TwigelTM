import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type {
    RegisterDto as RegisterRequest,
    LoginDto as LoginRequest,
    RegisterResponseDto as RegisterResponse,
    LoginResponseDto as LoginResponse,
    RefreshResponseDto as RefreshTokenResponse,
} from "@shared/schemas/user.schemas.ts"
import type { ApiError } from "../types/user";
import { useTeamspacesStore } from "./teamspacesStore.ts";
import type { UserCompactDto } from '@shared/schemas/response.schemas.ts';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
const STORAGE_KEY = 'auth-storage';

interface AuthState {
    user: UserCompactDto | null;
    accessToken: string | null;
    refreshToken: string | null;

    loading: boolean;
    error: string | null;

    register: (data: RegisterRequest) => Promise<void>;
    login: (data: LoginRequest) => Promise<void>;
    logout: () => Promise<void>;
    refreshAccessToken: () => Promise<boolean>;
    clearError: () => void;
    clearUser: () => void;
}

async function selectDefaultTeamspace() {
    const teamspacesStore = useTeamspacesStore.getState()
    await teamspacesStore.fetchTeamspaces()

    const { teamspaces, setCurrentTeamspaceId } = useTeamspacesStore.getState()
    const privateTeamspace = teamspaces.find(ts => ts.isPrivate)

    if (privateTeamspace) {
        setCurrentTeamspaceId(privateTeamspace.id)
    } else if (teamspaces.length > 0) {
        setCurrentTeamspaceId(teamspaces[0].id)
    }
}

export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            (set, get) => ({
                user: null,
                accessToken: null,
                refreshToken: null,

                loading: false,
                error: null,

                register: async (data: RegisterRequest) => {
                    set({ loading: true, error: null });

                    try {
                        const res = await fetch(`${API_BASE}/auth/register`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(data),
                        });

                        if (!res.ok) {
                            const errorData: ApiError = await res.json().catch(() => ({
                                message: `Registration failed (${res.status})`
                            }));
                            throw new Error(errorData.message);
                        }

                        const result: RegisterResponse = await res.json();

                        set({
                            user: {
                                id: result.id,
                                email: result.email,
                                username: result.username,
                                avatar: result.avatar,
                            },
                            accessToken: result.accessToken,
                            refreshToken: result.refreshToken,
                            loading: false,
                            error: null,
                        });

                        await selectDefaultTeamspace()
                    } catch (error) {
                        const errorMessage = error instanceof Error
                            ? error.message
                            : 'Unknown error during registration';

                        set({
                            error: errorMessage,
                            loading: false,
                        });
                        throw error;
                    }
                },

                login: async (data: LoginRequest) => {
                    set({ loading: true, error: null });

                    try {
                        const res = await fetch(`${API_BASE}/auth/login`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(data),
                        });

                        if (!res.ok) {
                            const errorData: ApiError = await res.json().catch(() => ({
                                message: `Login failed (${res.status})`
                            }));
                            throw new Error(errorData.message);
                        }

                        const result: LoginResponse = await res.json();

                        set({
                            user: result.user,
                            accessToken: result.accessToken,
                            refreshToken: result.refreshToken,
                            loading: false,
                            error: null,
                        });

                        await selectDefaultTeamspace();
                    } catch (error) {
                        const errorMessage = error instanceof Error
                            ? error.message
                            : 'Unknown error during login';

                        set({
                            error: errorMessage,
                            loading: false,
                        });
                        throw error;
                    }
                },

                logout: async () => {
                    const { accessToken } = get();

                    set({
                        user: null,
                        accessToken: null,
                        refreshToken: null,
                        error: null,
                    });

                    if (accessToken) {
                        try {
                            await fetch(`${API_BASE}/auth/logout`, {
                                method: 'POST',
                                headers: {
                                    'Authorization': `Bearer ${accessToken}`,
                                },
                            });
                        } catch (error) {
                            console.error('Logout API call failed:', error);
                        }
                    }
                },

                refreshAccessToken: async () => {
                    const { refreshToken } = get();

                    if (!refreshToken) {
                        return false;
                    }

                    try {
                        const res = await fetch(`${API_BASE}/auth/refresh`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ refreshToken }),
                        });

                        if (!res.ok) {
                            set({
                                user: null,
                                accessToken: null,
                                refreshToken: null,
                                error: 'Session expired. Please login again.',
                            });
                            return false;
                        }

                        const result: RefreshTokenResponse = await res.json();

                        set({
                            accessToken: result.accessToken,
                            error: null,
                        });

                        return true;
                    } catch (error) {
                        console.error('Token refresh failed:', error);
                        set({
                            user: null,
                            accessToken: null,
                            refreshToken: null,
                            error: 'Session expired. Please login again.',
                        });
                        return false;
                    }
                },

                clearError: () => {
                    set({ error: null });
                },

                clearUser: () => {
                    set({ user: null, accessToken: null, refreshToken: null });
                }
            }),
            {
                name: STORAGE_KEY,
                partialize: (state) => ({
                    user: state.user,
                    accessToken: state.accessToken,
                    refreshToken: state.refreshToken,
                }),
            }
        )
    )
);
