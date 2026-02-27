import React, { useState } from 'react';
import { Search, Settings, User, Moon, Sun } from 'lucide-react';
import {NotificationBell} from "../layouts/notification/components/NotificationBell.tsx";

interface HeaderProps {
    onSearch?: (query: string) => void;
    onSettingsClick?: () => void;
    onProfileClick?: () => void;
    onThemeToggle?: () => void;
    isDarkTheme?: boolean;
}

export const MainHeader: React.FC<HeaderProps> = ({
                                                       onSearch,
                                                       onSettingsClick,
                                                       onProfileClick,
                                                       onThemeToggle,
                                                       isDarkTheme = false
                                                   }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);
        onSearch?.(query);
    };

    return (
        <div className="twg-header fixed z-10">
            <div className="twg-header-left">
                <div className="twg-search">
                    <Search className="twg-search-icon" />
                    <input
                        type="text"
                        className="twg-search-input"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={handleSearchChange}
                    />
                </div>
            </div>

            <div className="twg-header-right">
                <button
                    className="twg-btn twg-btn-ghost twg-btn-sm"
                    onClick={onThemeToggle}
                    title={isDarkTheme ? 'Switch to light theme' : 'Switch to dark theme'}
                >
                    {isDarkTheme ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                <NotificationBell />

                <button
                    className="twg-btn twg-btn-ghost twg-btn-sm"
                    onClick={onSettingsClick}
                    title="Settings"
                >
                    <Settings size={16} />
                </button>

                <button
                    className="twg-btn twg-btn-ghost twg-btn-sm"
                    onClick={onProfileClick}
                    title="Profile"
                >
                    <User size={16} />
                </button>
            </div>
        </div>
    );
};