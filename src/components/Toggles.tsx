import { useLanguageContext } from '../context/LanguageContext';
import { useThemeContext } from '../context/ThemeContext';

export function ThemeToggle() {
    const { theme, toggleTheme } = useThemeContext();
    const { lang } = useLanguageContext();
    const label = lang === 'es' ? 'Cambiar tema claro/oscuro' : 'Toggle light/dark theme';

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={label}
            title={label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-color bg-bg-surface text-text-primary transition hover:scale-105 hover:border-accent-primary"
        >
            {theme === 'dark' ? (
                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-[18px] w-[18px]"
                >
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
            ) : (
                <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-[18px] w-[18px]"
                >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            )}
        </button>
    );
}

export function LanguageToggle() {
    const { lang, toggleLang } = useLanguageContext();
    const label = lang === 'es' ? 'Cambiar a Inglés' : 'Switch to Spanish';
    const text = lang === 'es' ? 'EN' : 'ES';

    return (
        <button
            type="button"
            onClick={toggleLang}
            aria-label={label}
            title={label}
            className="inline-flex h-10 items-center justify-center rounded-full border border-border-color bg-bg-surface px-3.5 text-xs font-semibold tracking-widest text-text-primary transition hover:scale-105 hover:border-accent-primary"
        >
            {text}
        </button>
    );
}
