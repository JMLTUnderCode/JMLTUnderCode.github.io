import { useCallback, useEffect, useState } from 'react';

import type { Lang } from '../i18n/translations';

export type { Lang };
const STORAGE_KEY = 'landing:lang';

function readStoredLanguage(): Lang | null {
    try {
        const storage = typeof window !== 'undefined' ? window.localStorage : null;
        const saved = storage?.getItem(STORAGE_KEY);
        if (saved === 'es' || saved === 'en') {
            return saved;
        }
        return null;
    } catch {
        return null;
    }
}

function detectInitialLanguage(): Lang {
    const saved = readStoredLanguage();
    if (saved) {
        return saved;
    }
    const browserLang = (navigator.language || 'en').toLowerCase();
    return browserLang.startsWith('es') ? 'es' : 'en';
}

export function useLanguage() {
    const [lang, setLang] = useState<Lang>(detectInitialLanguage);

    useEffect(() => {
        try {
            window.localStorage.setItem('landing:lang', lang);
        } catch {
            // Ignora entornos sin localStorage (p. ej. tests).
        }
    }, [lang]);

    const toggleLang = useCallback(() => {
        setLang((current) => (current === 'es' ? 'en' : 'es'));
    }, []);

    return { lang, setLang, toggleLang };
}

export { STORAGE_KEY as LANGUAGE_STORAGE_KEY };
