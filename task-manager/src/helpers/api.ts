import {useAuthStore} from '../stores/authStore';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export interface ApiError {
    message: string;
    statusCode?: number;
    field?: string;
}

export class ApiException extends Error {
    public readonly statusCode: number;
    public readonly field?: string;

    constructor(message: string, statusCode: number, field?: string) {
        super(message);
        this.name = 'ApiException';
        this.statusCode = statusCode;
        this.field = field;
    }
}

interface FetchOptions extends Omit<RequestInit, 'body'> {
    requiresAuth?: boolean;
    body?: object | FormData
}


export async function apiFetch<TResponse = unknown>(
    endpoint: string,
    options: FetchOptions = {}
): Promise<TResponse> {
    const {
        requiresAuth = false,
        headers: customHeaders = {},
        body,
        ...restOptions
    } = options;

    const headers: Record<string, string> = {
        ...(customHeaders as Record<string, string>),
    };

    if (!(body instanceof FormData) && body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }

    if (requiresAuth) {
        const {accessToken} = useAuthStore.getState();

        if (!accessToken) {
            throw new ApiException('No access token available', 401);
        }

        headers['Authorization'] = `Bearer ${accessToken}`;
    }

    const requestBody = body instanceof FormData
        ? body
        : body
            ? JSON.stringify(body)
            : undefined;

    try {
        let response = await fetch(`${API_BASE}${endpoint}`, {
            ...restOptions,
            headers,
            body: requestBody,
        });

        if (response.status === 401 && requiresAuth) {
            const {refreshAccessToken} = useAuthStore.getState();

            const refreshed = await refreshAccessToken();

            if (refreshed) {
                const newAccessToken = useAuthStore.getState().accessToken;

                if (newAccessToken) {
                    headers['Authorization'] = `Bearer ${newAccessToken}`;

                    response = await fetch(`${API_BASE}${endpoint}`, {
                        ...restOptions,
                        headers,
                        body: requestBody,
                    });
                }
            } else {
                throw new ApiException('Session expired. Please login again.', 401);
            }
        }

        if (!response.ok) {
            let errorData: ApiError;

            try {
                errorData = await response.json();
            } catch {
                errorData = {
                    message: `Request failed with status ${response.status}`,
                    statusCode: response.status,
                };
            }

            throw new ApiException(
                errorData.message || 'Request failed',
                response.status,
                errorData.field
            );
        }

        if (response.status === 204) {
            return undefined as TResponse;
        }

        const data = await response.json();
        return data as TResponse;

    } catch (error) {
        if (error instanceof ApiException) {
            throw error;
        }

        if (error instanceof Error) {
            throw new ApiException(error.message, 0);
        }

        throw new ApiException('Unknown error occurred', 0);
    }
}


/**
 * GET запрос
 */
export async function apiGet<TResponse>(
    endpoint: string,
    requiresAuth = false
): Promise<TResponse> {
    return apiFetch<TResponse>(endpoint, {
        method: 'GET',
        requiresAuth,
    });
}

/**
 * POST запрос
 */
export async function apiPost<TResponse>(
    endpoint: string,
    body: Record<string, unknown>,
    requiresAuth = false
): Promise<TResponse> {
    return apiFetch<TResponse>(endpoint, {
        method: 'POST',
        body,
        requiresAuth,
    });
}

/**
 * PATCH запрос
 */
export async function apiPatch<TResponse>(
    endpoint: string,
    body: Record<string, unknown>,
    requiresAuth = false
): Promise<TResponse> {
    return apiFetch<TResponse>(endpoint, {
        method: 'PATCH',
        body,
        requiresAuth,
    });
}

/**
 * PUT запрос
 */
export async function apiPut<TResponse>(
    endpoint: string,
    body: Record<string, unknown>,
    requiresAuth = false
): Promise<TResponse> {
    return apiFetch<TResponse>(endpoint, {
        method: 'PUT',
        body,
        requiresAuth,
    });
}

/**
 * DELETE запрос
 */
export async function apiDelete<TResponse = void>(
    endpoint: string,
    requiresAuth = false
): Promise<TResponse> {
    return apiFetch<TResponse>(endpoint, {
        method: 'DELETE',
        requiresAuth,
    });
}

/**
 * Загрузка файла
 */
export async function apiUpload<TResponse>(
    endpoint: string,
    formData: FormData,
    requiresAuth = true
): Promise<TResponse> {
    return apiFetch<TResponse>(endpoint, {
        method: 'POST',
        body: formData,
        requiresAuth,
    });
}