// ===== БАЗОВЫЕ ТИПЫ =====

// Минимальный профиль пользователя (для отображения)
export interface UserProfile {
    id: number;
    email: string;
    username: string;
    avatar: string | null;
}

// Публичный профиль (для других пользователей)
export interface PublicUser {
    id: number;
    username: string;
    avatar: string | null;
    bio?: string;
    createdAt: string; // ISO string от API
}

// Полный профиль текущего пользователя
export interface CurrentUser extends UserProfile {
    isActive: boolean;
    settings: UserSettings;
    createdAt: string;
    updatedAt: string;
    lastLoginAt?: string;
    emailVerified?: boolean;
}

// Настройки пользователя (строго типизированные)
export interface UserSettings {
    theme?: 'light' | 'dark' | 'auto';
    language?: 'en' | 'uk' | 'ru';
    notifications?: NotificationSettings;
    timezone?: string;
    dateFormat?: 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';
}

export interface NotificationSettings {
    email: boolean;
    push: boolean;
    mentions: boolean;
    taskUpdates: boolean;
}

// ===== API REQUEST/RESPONSE ТИПЫ =====

export interface RegisterRequest {
    email: string;
    username: string;
    password: string;
}

export interface RegisterResponse {
    id: number;
    email: string;
    username: string;
    avatar: string | null;
    accessToken: string;
    refreshToken: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    user: UserProfile;
}

export interface RefreshTokenRequest {
    refreshToken: string;
}

export interface RefreshTokenResponse {
    accessToken: string;
}

// ===== ERROR TYPES =====

export interface ApiError {
    message: string;
    statusCode?: number;
    field?: string; // Для валидационных ошибок
}

export interface ValidationError extends ApiError {
    field: string;
    constraints: string[];
}