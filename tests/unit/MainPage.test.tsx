import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { LanguageProvider } from '../../src/context/LanguageContext';
import { ThemeProvider } from '../../src/context/ThemeContext';
import { MainPage } from '../../src/pages/MainPage';

function createStorageMock() {
    const store: Record<string, string> = {};
    return {
        getItem: (key: string) => (key in store ? store[key] : null),
        setItem: (key: string, value: string) => {
            store[key] = value;
        },
        removeItem: (key: string) => {
            delete store[key];
        },
        clear: () => {
            for (const key of Object.keys(store)) delete store[key];
        },
        key: (index: number) => Object.keys(store)[index] ?? null,
        get length() {
            return Object.keys(store).length;
        },
    };
}

function renderMainPage() {
    return render(
        <LanguageProvider>
            <ThemeProvider>
                <MainPage />
            </ThemeProvider>
        </LanguageProvider>
    );
}

describe('MainPage', () => {
    beforeEach(() => {
        Object.defineProperty(window, 'localStorage', {
            value: createStorageMock(),
            writable: true,
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('renderiza las 6 fichas de enlace', () => {
        renderMainPage();
        const links = screen.getAllByRole('link');
        // 6 fichas + enlace de CV = 7 enlaces mínimos
        expect(links.length).toBeGreaterThanOrEqual(7);
    });

    it('muestra el título profesional en español cuando el idioma es es', () => {
        window.localStorage.setItem('landing:lang', 'es');
        renderMainPage();
        expect(screen.getByText(/Desarrollo software/i)).toBeInTheDocument();
        expect(screen.getByText('Portafolio')).toBeInTheDocument();
    });

    it('alterna el idioma al pulsar el botón y actualiza los textos', async () => {
        window.localStorage.setItem('landing:lang', 'es');
        const user = userEvent.setup();
        renderMainPage();
        const button = screen.getByRole('button', { name: /cambiar a inglés/i });
        await user.click(button);
        expect(screen.getByText(/I build software/i)).toBeInTheDocument();
        expect(screen.getByText('Portfolio')).toBeInTheDocument();
    });

    it('el botón de descarga de CV tiene atributo download', () => {
        renderMainPage();
        const cvLink = screen.getAllByRole('link').find((a) => a.hasAttribute('download'));
        expect(cvLink).toBeTruthy();
        expect(cvLink?.getAttribute('download')).toMatch(/CV-Junior-Lara-(ES|EN)\.pdf/);
    });
});
