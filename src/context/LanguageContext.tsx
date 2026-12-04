import { type ReactNode, createContext, useContext } from 'react';

import { type Lang, useLanguage } from '../hooks/useLanguage';

interface LanguageContextValue {
    lang: Lang;
    toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const { lang, toggleLang } = useLanguage();
    return (
        <LanguageContext.Provider value={{ lang, toggleLang }}>{children}</LanguageContext.Provider>
    );
}

export function useLanguageContext() {
    const ctx = useContext(LanguageContext);
    if (!ctx) {
        throw new Error('useLanguageContext must be used within LanguageProvider');
    }
    return ctx;
}
