import { expect, test } from '@playwright/test';

test('muestra la tarjeta de presentación', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Junior Miguel Lara Torres' })).toBeVisible();
    expect(errors).toEqual([]);
});

test('alterna el idioma y actualiza el título profesional', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: /switch to spanish|cambiar a inglés/i });
    await expect(toggle).toBeVisible();
    await toggle.click();
    // Tras el clic, el título profesional debe cambiar de idioma.
    await expect(
        page.getByText(
            /Software Developer \| Automations|Desarrollador de Software \| Automatizaciones/
        )
    ).toBeVisible();
});

test('alterna el tema y actualiza data-theme', async ({ page }) => {
    await page.goto('/');
    const themeToggle = page.getByRole('button', {
        name: /toggle light\/dark theme|cambiar tema claro\/oscuro/i,
    });
    await expect(themeToggle).toBeVisible();
    const before = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    await themeToggle.click();
    const after = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    expect(after).not.toBe(before);
});

test('muestra las fichas de enlace y el botón de descarga de CV', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Portafolio').or(page.getByText('Portfolio'))).toBeVisible();
    await expect(page.getByRole('link', { name: /descargar cv|download cv/i })).toBeVisible();
});
