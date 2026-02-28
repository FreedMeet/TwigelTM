import {useEffect, useState} from "react";
import {getInitialTheme, type Theme} from "./theme.utils.ts";
import { ThemeContext } from "./ThemeContext.tsx";


interface ThemeProviderProps {
    children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
    const [theme, setThemeState] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        localStorage.setItem('notion-theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setThemeState(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    return (
        <ThemeContext.Provider
            value={{ theme, toggleTheme, setTheme }}
        >
            {children}
        </ThemeContext.Provider>
    );
};