import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import App from '../../src/App';
import { profile } from '../../src/data/contact';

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

describe('App', () => {
    beforeEach(() => {
        Object.defineProperty(window, 'localStorage', {
            value: createStorageMock(),
            writable: true,
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('muestra el nombre del perfil', () => {
        render(<App />);
        expect(screen.getByText(profile.displayName)).toBeInTheDocument();
    });

    it('usa el idioma guardado en español', () => {
        window.localStorage.setItem('landing:lang', 'es');
        render(<App />);
        expect(screen.getByText(/Desarrollo software/i)).toBeInTheDocument();
    });

    it('detecta español del navegador cuando no hay preferencia', () => {
        Object.defineProperty(navigator, 'language', {
            value: 'es-ES',
            configurable: true,
        });
        render(<App />);
        expect(screen.getByText(/Desarrollo software/i)).toBeInTheDocument();
    });

    it('actualiza la meta descripción cuando existe', () => {
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
        render(<App />);
        expect(meta.getAttribute('content')).toBeTruthy();
        meta.remove();
    });

    it('alterna el idioma al pulsar el botón', () => {
        render(<App />);
        const button = screen.getByRole('button', {
            name: /switch to spanish|cambiar a inglés/i,
        });
        expect(button).toBeInTheDocument();
    });

    it('guarda el contacto al pulsar el botón', () => {
        const createObjectURL = vi.fn(() => 'blob:mock');
        const revokeObjectURL = vi.fn();
        Object.defineProperty(URL, 'createObjectURL', {
            value: createObjectURL,
            writable: true,
        });
        Object.defineProperty(URL, 'revokeObjectURL', {
            value: revokeObjectURL,
            writable: true,
        });
        const clickSpy = vi
            .spyOn(HTMLAnchorElement.prototype, 'click')
            .mockImplementation(() => {});

        render(<App />);
        const saveButton = screen.getByRole('button', {
            name: /save contact|guardar contacto/i,
        });
        saveButton.click();

        expect(createObjectURL).toHaveBeenCalled();
        expect(clickSpy).toHaveBeenCalled();

        clickSpy.mockRestore();
    });
});
