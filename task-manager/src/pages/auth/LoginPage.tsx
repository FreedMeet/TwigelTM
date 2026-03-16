import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, Mail } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useNavigate } from 'react-router-dom';
import { useSearchParams } from "react-router-dom"
import { useInvitationStore } from 'src/stores/invitationStore';


export const LoginPage: React.FC = () => {
    const [searchParams] = useSearchParams()
    const redirectTo = searchParams.get('redirect') || '/'
    const inviteToken = searchParams.get('token')
    const prefillEmail = searchParams.get('email') || ''
    const forceRegister = searchParams.get('register') === 'true'

    const [isLogin, setIsLogin] = useState(!forceRegister);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const {
        register,
        login,
        loading: isLoading,
        error: authError,
    } = useAuthStore();

    const { acceptInvitation } = useInvitationStore()

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: prefillEmail,
        password: '',
        username: '',
        confirmPassword: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setLocalError(null);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLocalError(null);

        if (isLogin) {
            try {
                await login({
                    email: formData.email,
                    password: formData.password,
                });

                if (inviteToken) {
                    await acceptInvitation(inviteToken)
                }

                navigate(redirectTo);
            } catch (err: unknown) {
                const message = err instanceof Error ? err.message : '';
                setLocalError(`Login failed. Please check your credentials. ${message}`);
            }
        } else {
            if (formData.password !== formData.confirmPassword) {
                setLocalError('Passwords do not match');
                return;
            }

            try {
                await register({
                    email: formData.email,
                    username: formData.username,
                    password: formData.password,
                });

                if (inviteToken) {
                    await acceptInvitation(inviteToken)
                }

                navigate(redirectTo);
            } catch (err) {
                const message = err instanceof Error ? err.message : '';
                setLocalError(`Registration failed. Please try again. ${message}`);
            }
        }
    };
    return (
        <div className="twg-auth">
            <div className="twg-auth-container">
                <div className="twg-auth-header">
                    <h1 className="twg-auth-title">Welcome to TaskManager</h1>
                    <p className="twg-auth-subtitle">
                        {isLogin ? 'Sign in to your account' : 'Create a new account'}
                    </p>
                </div>

                {(authError || localError) && (
                    <div className="twg-alert twg-alert-error">
                        {authError || localError}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="twg-auth-form">
                    {!isLogin && (
                        <div className="twg-auth-field">
                            <div className="twg-auth-input-wrapper">
                                <User size={16} className="twg-auth-input-icon" />
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    placeholder="Enter your username"
                                    className="twg-auth-input"
                                    required={!isLogin}
                                />
                            </div>
                        </div>
                    )}

                    <div className="twg-auth-field">
                        <div className="twg-auth-input-wrapper">
                            <Mail size={16} className="twg-auth-input-icon" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter your email"
                                className="twg-auth-input"
                                required
                            />
                        </div>
                    </div>

                    <div className="twg-auth-field">
                        <div className="twg-auth-input-wrapper">
                            <Lock size={16} className="twg-auth-input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter your password"
                                className="twg-auth-input"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="twg-input-button"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                    </div>

                    {!isLogin && (
                        <div className="twg-auth-field">
                            <div className="twg-auth-input-wrapper">
                                <Lock size={16} className="twg-auth-input-icon" />
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    placeholder="Confirm your password"
                                    className="twg-auth-input"
                                    required={!isLogin}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="twg-input-button"
                                >
                                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="twg-btn twg-btn-primary twg-btn-lg twg-w-full"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Loading...' : (isLogin ? 'Sign In' : 'Create Account')}
                    </button>
                </form>

                <div className="twg-auth-footer">
                    <p className="twg-auth-switch">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            type="button"
                            className="twg-auth-switch-link"
                            onClick={() => setIsLogin(!isLogin)}
                        >
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};
