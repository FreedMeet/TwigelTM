import React, { useState, useEffect } from 'react';
import { User, Lock, Eye, EyeOff, Mail } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const LoginPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // Параметры из URL
    const redirectTo = searchParams.get('redirect') || '/';
    const prefillEmail = searchParams.get('email') || '';
    const forceRegister = searchParams.get('register') === 'true';

    const [isLogin, setIsLogin] = useState(!forceRegister);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const { register, login, loading: isLoading, error: authError } = useAuthStore();

    const [formData, setFormData] = useState({
        email: prefillEmail,
        password: '',
        username: '',
        confirmPassword: ''
    });

    // Если email пришел в URL позже (например, после загрузки стора), обновляем форму
    useEffect(() => {
        if (prefillEmail) {
            setFormData(prev => ({ ...prev, email: prefillEmail }));
        }
    }, [prefillEmail]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setLocalError(null);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLocalError(null);

        try {
            if (isLogin) {
                await login({ email: formData.email, password: formData.password });
            } else {
                if (formData.password !== formData.confirmPassword) {
                    setLocalError('Passwords do not match');
                    return;
                }
                await register({
                    email: formData.email,
                    username: formData.username,
                    password: formData.password,
                });
            }
            // После успеха просто идем назад на страницу инвайта (или куда просили)
            navigate(redirectTo);
        } catch (err: any) {
            setLocalError(err.message || 'Authentication failed');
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
                                    placeholder="Username"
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
                                placeholder="Email"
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
                                placeholder="Password"
                                className="twg-auth-input"
                                required
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="twg-input-button">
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
                                    placeholder="Confirm Password"
                                    className="twg-auth-input"
                                    required={!isLogin}
                                />
                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="twg-input-button">
                                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                    )}

                    <button type="submit" className="twg-btn twg-btn-primary twg-btn-lg twg-w-full" disabled={isLoading}>
                        {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
                    </button>
                </form>

                <div className="twg-auth-footer">
                    <p className="twg-auth-switch">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button type="button" className="twg-auth-switch-link" onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};