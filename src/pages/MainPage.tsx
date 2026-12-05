import { useEffect } from 'react';

import { LinkCard } from '../components/LinkCard';
import { LanguageToggle, ThemeToggle } from '../components/Toggles';
import { DownloadIcon, SaveContactIcon } from '../components/icons';
import { useLanguageContext } from '../context/LanguageContext';
import { useThemeContext } from '../context/ThemeContext';
import { contact, cv, profile } from '../data/contact';
import { useLinks } from '../hooks/useLinks';
import { type Translations, translations } from '../i18n/translations';

export function MainPage() {
    const { lang } = useLanguageContext();
    const { theme } = useThemeContext();
    const t: Translations = translations[lang];
    const links = useLinks(t);

    useEffect(() => {
        document.documentElement.lang = lang;
        const meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', t.metaDescription);
    }, [lang, t.metaDescription]);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const handleSaveContact = () => {
        const vcard = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            'N:Lara Torres;Junior Miguel;;;',
            `FN:${profile.name}`,
            `TITLE:${t.title}`,
            'TEL;TYPE=CELL:+584120247180',
            `EMAIL;TYPE=INTERNET:${contact.email.replace('mailto:', '')}`,
            `URL:${contact.portfolio}`,
            'END:VCARD',
        ].join('\r\n');
        const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `${profile.name.replace(/\s+/g, '_')}.vcf`;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(url);
    };

    const cvHref = lang === 'es' ? cv.es : cv.en;
    const cvDownload = lang === 'es' ? 'CV-Junior-Lara-ES.pdf' : 'CV-Junior-Lara-EN.pdf';

    return (
        <div className="min-h-screen bg-bg-page text-text-primary font-sans flex flex-col">
            <header className="mx-auto flex w-full max-w-[560px] items-center justify-end px-5 pt-5 pb-2">
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <LanguageToggle />
                </div>
            </header>

            <main className="mx-auto w-full max-w-[560px] flex-1 px-5 pt-4 pb-10">
                <section className="mb-7 text-center">
                    <div className="mx-auto mb-4 flex h-48 w-48 items-center justify-center overflow-hidden rounded-xl border-2 border-border-color bg-bg-surface shadow-card">
                        <img
                            src={profile.photo}
                            alt={profile.displayName}
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <h1 className="mb-1 font-display text-[25px] font-bold">
                        {profile.displayName}
                    </h1>
                    <p className="mb-3 text-[21px] font-semibold text-accent-secondary">
                        {t.title}
                    </p>
                    <p className="mx-auto mb-5 max-w-[440px] text-sm text-text-secondary">
                        {t.bio}
                    </p>

                    <div className="grid grid-cols-2 gap-3 max-[420px]:grid-cols-1">
                        <a
                            href={cvHref}
                            download={cvDownload}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-accent-cv px-4 py-3.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5 hover:opacity-90"
                        >
                            <DownloadIcon />
                            <span>{t.downloadCv}</span>
                        </a>
                        <button
                            type="button"
                            onClick={handleSaveContact}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-border-color bg-bg-surface px-4 py-3.5 text-sm font-semibold text-text-primary shadow-card transition hover:-translate-y-0.5 hover:border-accent-primary"
                        >
                            <SaveContactIcon />
                            <span>{t.saveContact}</span>
                        </button>
                    </div>
                </section>

                <nav className="flex flex-col gap-3" aria-label={t.linksNavAria}>
                    {links.map((link) => (
                        <LinkCard
                            key={link.href}
                            href={link.href}
                            icon={link.icon}
                            title={link.title}
                            subtitle={link.subtitle}
                            arrow={link.arrow}
                            target={link.target}
                            rel={link.rel}
                        />
                    ))}
                </nav>
            </main>

            <footer className="border-t border-border-color py-6 text-center text-sm text-accent-secondary">
                {t.footer}
            </footer>
        </div>
    );
}
