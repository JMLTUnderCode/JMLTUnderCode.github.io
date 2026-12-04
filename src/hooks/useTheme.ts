import { useCallback, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'landing:theme';

function readStoredTheme(): Theme | null {
    try {
        const saved =
            typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
        if (saved === 'light' || saved === 'dark') {
            return saved;
        }
        return null;
    } catch {
        return null;
    }
}

function detectInitialTheme(): Theme {
    const saved = readStoredTheme();
    if (saved) {
        return saved;
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark';
}

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(detectInitialTheme);

    useEffect(() => {
        try {
            window.localStorage.setItem('landing:theme', theme);
        } catch {
            // Ignora entornos sin localStorage (p. ej. tests).
        }
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
    }, []);

    return { theme, setTheme, toggleTheme };
}

export { STORAGE_KEY as THEME_STORAGE_KEY };
