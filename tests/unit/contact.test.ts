import { describe, expect, it } from 'vitest';

import { contact, cv, profile } from '../../src/data/contact';

describe('contact data', () => {
    it('expone perfil, enlaces de contacto y CVs', () => {
        expect(profile.name).toBeTruthy();
        expect(profile.title).toBeTruthy();
        expect(profile.photo).toMatch(/^\//);
        expect(contact.email).toMatch(/^mailto:/);
        expect(contact.portfolio).toMatch(/^https?:\/\//);
        expect(cv.en).toMatch(/^\/cv\//);
        expect(cv.es).toMatch(/^\/cv\//);
        expect(contact.github).toMatch(/^https:\/\/github\.com\//);
    });
});
